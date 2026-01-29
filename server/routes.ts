import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import pgSession from "connect-pg-simple";
import { pool } from "./db";

const scryptAsync = promisify(scrypt);

const PgSession = pgSession(session);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePassword(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session setup
  app.use(
    session({
      store: new PgSession({ pool, createTableIfMissing: true }),
      secret: process.env.SESSION_SECRET || "default_secret",
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 30 * 24 * 60 * 60 * 1000 }, // 30 days
    })
  );

  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await storage.getUserByUsername(username);
        if (!user || !(await comparePassword(password, user.password))) {
          return done(null, false);
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );

  passport.serializeUser((user: any, done) => done(null, user.id));
  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });

  // Auth Routes
  app.post(api.auth.login.path, passport.authenticate("local"), (req, res) => {
    if (req.user) {
      const { id, username, isAdmin } = req.user as any;
      res.json({ id, username, isAdmin });
    } else {
      res.status(401).json({ message: "Login failed" });
    }
  });

  app.post(api.auth.logout.path, (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.json({ message: "Logged out" });
    });
  });

  app.get(api.auth.me.path, (req, res) => {
    if (req.user) {
      const { id, username, isAdmin } = req.user as any;
      res.json({ id, username, isAdmin });
    } else {
      res.json(null);
    }
  });

  // Middleware to check admin
  const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    if (req.isAuthenticated() && (req.user as any).isAdmin) {
      return next();
    }
    res.status(403).send("Forbidden");
  };

  // --- API Routes ---

  // Slots
  app.get(api.slots.list.path, async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const featured = req.query.featured === "true" || req.query.featured === "1";
    const slots = await storage.getSlots(limit, featured);
    res.json(slots);
  });

  app.get(api.slots.getBySlug.path, async (req, res) => {
    const slug = req.params.slug as string;
    const slot = await storage.getSlotBySlug(slug);
    if (!slot) return res.status(404).json({ message: "Slot not found" });
    res.json(slot);
  });

  app.post(api.slots.create.path, requireAdmin, async (req, res) => {
    const parsed = api.slots.create.input.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    const slot = await storage.createSlot(parsed.data);
    res.status(201).json(slot);
  });

  app.put(api.slots.update.path, requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const parsed = api.slots.update.input.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    try {
      const slot = await storage.updateSlot(id, parsed.data);
      res.json(slot);
    } catch (e) {
      res.status(404).json({ message: "Slot not found" });
    }
  });

  app.delete(api.slots.delete.path, requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    await storage.deleteSlot(id);
    res.sendStatus(204);
  });

  // Casinos
  app.get(api.casinos.list.path, async (req, res) => {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const featured = req.query.featured === "true";
    const casinos = await storage.getCasinos(limit, featured);
    res.json(casinos);
  });

  app.get(api.casinos.getBySlug.path, async (req, res) => {
    const slug = req.params.slug as string;
    const casino = await storage.getCasinoBySlug(slug);
    if (!casino) return res.status(404).json({ message: "Casino not found" });
    res.json(casino);
  });

  app.post(api.casinos.create.path, requireAdmin, async (req, res) => {
    const parsed = api.casinos.create.input.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    const casino = await storage.createCasino(parsed.data);
    res.status(201).json(casino);
  });

  app.put(api.casinos.update.path, requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const parsed = api.casinos.update.input.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    try {
      const casino = await storage.updateCasino(id, parsed.data);
      res.json(casino);
    } catch (e) {
      res.status(404).json({ message: "Casino not found" });
    }
  });

  app.delete(api.casinos.delete.path, requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    await storage.deleteCasino(id);
    res.sendStatus(204);
  });

  // Posts
  app.get(api.posts.list.path, async (req, res) => {
    const category = req.query.category as string;
    const posts = await storage.getPosts(category);
    res.json(posts);
  });

  app.get(api.posts.getBySlug.path, async (req, res) => {
    const slug = req.params.slug as string;
    const post = await storage.getPostBySlug(slug);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  });

  app.post(api.posts.create.path, requireAdmin, async (req, res) => {
    const parsed = api.posts.create.input.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    const post = await storage.createPost(parsed.data);
    res.status(201).json(post);
  });

  app.put(api.posts.update.path, requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const parsed = api.posts.update.input.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    try {
      const post = await storage.updatePost(id, parsed.data);
      res.json(post);
    } catch (e) {
      res.status(404).json({ message: "Post not found" });
    }
  });

  app.delete(api.posts.delete.path, requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    await storage.deletePost(id);
    res.sendStatus(204);
  });

  // Seeding
  if ((await storage.getUserByUsername("admin")) === undefined) {
    const hashedPassword = await hashPassword("password");
    await storage.createUser({
      username: "admin",
      password: hashedPassword,
      isAdmin: true,
    });
    console.log("Admin user created (admin/password)");
  }

  // Seed sample data if empty
  const existingSlots = await storage.getSlots();
  if (existingSlots.length === 0) {
    await storage.createSlot({
      title: "Starburst",
      slug: "starburst",
      provider: "NetEnt",
      rtp: "96.09%",
      volatility: "Low",
      maxWin: "500x",
      rating: 90,
      content: "Starburst is a classic slot game...",
      pros: ["Simple gameplay", "Frequent wins"],
      cons: ["Low max win"],
      isFeatured: true,
      metaTitle: "Starburst Slot Review",
      metaDescription: "Read our review of Starburst slot.",
    });
  }

  const existingCasinos = await storage.getCasinos();
  if (existingCasinos.length === 0) {
    await storage.createCasino({
      title: "SlotMaster",
      slug: "slot-master",
      rating: 95,
      content: "SlotMaster offers great bonuses...",
      pros: ["Fast withdrawals", "24/7 Support"],
      cons: ["Limited table games"],
      isFeatured: true,
      metaTitle: "SlotMaster Casino Review",
      metaDescription: "Full review of SlotMaster casino.",
    });
  }
  
  return httpServer;
}
