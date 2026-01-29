import { 
  users, slots, casinos, posts,
  type User, type InsertUser,
  type Slot, type InsertSlot,
  type Casino, type InsertCasino,
  type Post, type InsertPost
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Slots
  getSlots(limit?: number, featured?: boolean): Promise<Slot[]>;
  getSlot(id: number): Promise<Slot | undefined>;
  getSlotBySlug(slug: string): Promise<Slot | undefined>;
  createSlot(slot: InsertSlot): Promise<Slot>;
  updateSlot(id: number, slot: Partial<InsertSlot>): Promise<Slot>;
  deleteSlot(id: number): Promise<void>;

  // Casinos
  getCasinos(limit?: number, featured?: boolean): Promise<Casino[]>;
  getCasino(id: number): Promise<Casino | undefined>;
  getCasinoBySlug(slug: string): Promise<Casino | undefined>;
  createCasino(casino: InsertCasino): Promise<Casino>;
  updateCasino(id: number, casino: Partial<InsertCasino>): Promise<Casino>;
  deleteCasino(id: number): Promise<void>;

  // Posts
  getPosts(category?: string): Promise<Post[]>;
  getPost(id: number): Promise<Post | undefined>;
  getPostBySlug(slug: string): Promise<Post | undefined>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: number, post: Partial<InsertPost>): Promise<Post>;
  deletePost(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Slots
  async getSlots(limit?: number, featured?: boolean): Promise<Slot[]> {
    let query = db.select().from(slots).orderBy(desc(slots.createdAt));
    if (featured) {
      query = query.where(eq(slots.isFeatured, true)) as any;
    }
    if (limit) {
      query = query.limit(limit) as any;
    }
    return await query;
  }

  async getSlot(id: number): Promise<Slot | undefined> {
    const [slot] = await db.select().from(slots).where(eq(slots.id, id));
    return slot;
  }

  async getSlotBySlug(slug: string): Promise<Slot | undefined> {
    const [slot] = await db.select().from(slots).where(eq(slots.slug, slug));
    return slot;
  }

  async createSlot(insertSlot: InsertSlot): Promise<Slot> {
    const [slot] = await db.insert(slots).values(insertSlot).returning();
    return slot;
  }

  async updateSlot(id: number, updates: Partial<InsertSlot>): Promise<Slot> {
    const [slot] = await db.update(slots).set(updates).where(eq(slots.id, id).as(eq(slots.id, id))).returning();
    return slot;
  }

  async deleteSlot(id: number): Promise<void> {
    await db.delete(slots).where(eq(slots.id, id));
  }

  // Casinos
  async getCasinos(limit?: number, featured?: boolean): Promise<Casino[]> {
    let query = db.select().from(casinos).orderBy(desc(casinos.createdAt));
    if (featured) {
      query = query.where(eq(casinos.isFeatured, true)) as any;
    }
    if (limit) {
      query = query.limit(limit) as any;
    }
    return await query;
  }

  async getCasino(id: number): Promise<Casino | undefined> {
    const [casino] = await db.select().from(casinos).where(eq(casinos.id, id));
    return casino;
  }

  async getCasinoBySlug(slug: string): Promise<Casino | undefined> {
    const [casino] = await db.select().from(casinos).where(eq(casinos.slug, slug));
    return casino;
  }

  async createCasino(insertCasino: InsertCasino): Promise<Casino> {
    const [casino] = await db.insert(casinos).values(insertCasino).returning();
    return casino;
  }

  async updateCasino(id: number, updates: Partial<InsertCasino>): Promise<Casino> {
    const [casino] = await db.update(casinos).set(updates).where(eq(casinos.id, id)).returning();
    return casino;
  }

  async deleteCasino(id: number): Promise<void> {
    await db.delete(casinos).where(eq(casinos.id, id));
  }

  // Posts
  async getPosts(category?: string): Promise<Post[]> {
    let query = db.select().from(posts).orderBy(desc(posts.createdAt));
    if (category) {
      query = query.where(eq(posts.category, category)) as any;
    }
    return await query;
  }

  async getPost(id: number): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async getPostBySlug(slug: string): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.slug, slug));
    return post;
  }

  async createPost(insertPost: InsertPost): Promise<Post> {
    const [post] = await db.insert(posts).values(insertPost).returning();
    return post;
  }

  async updatePost(id: number, updates: Partial<InsertPost>): Promise<Post> {
    const [post] = await db.update(posts).set(updates).where(eq(posts.id, id)).returning();
    return post;
  }

  async deletePost(id: number): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }
}

export const storage = new DatabaseStorage();
