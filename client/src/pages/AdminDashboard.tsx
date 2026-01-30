import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useSlots, useCreateSlot, useUpdateSlot, useDeleteSlot } from "@/hooks/use-slots";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Trash2, Edit, Loader2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCasinos, useCreateCasino, useUpdateCasino, useDeleteCasino } from "@/hooks/use-casinos";
import { usePosts, useCreatePost, useUpdatePost, useDeletePost } from "@/hooks/use-posts";
import { Slot, Casino, Post, InsertSlot, InsertCasino, InsertPost, insertSlotSchema, insertCasinoSchema, insertPostSchema } from "@shared/schema";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";

export default function AdminDashboard() {
  const { data: user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  
  if (!user || !user.isAdmin) {
    setLocation("/auth");
    return null;
  }

  return (
    <div className="min-h-screen pt-24 pb-12 container mx-auto px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display font-bold text-white">Admin Dashboard</h1>
      </div>

      <Tabs defaultValue="slots" className="w-full">
        <TabsList className="bg-card border border-white/5">
          <TabsTrigger value="slots">Slots</TabsTrigger>
          <TabsTrigger value="casinos">Casinos</TabsTrigger>
          <TabsTrigger value="posts">Blog Posts</TabsTrigger>
        </TabsList>

        <TabsContent value="slots" className="mt-6">
          <SlotsManager />
        </TabsContent>
        <TabsContent value="casinos" className="mt-6">
          <CasinosManager />
        </TabsContent>
        <TabsContent value="posts" className="mt-6">
          <PostsManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ProsConsEditor({ control, name, label }: { control: any, name: "pros" | "cons", label: string }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name
  });

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <FormLabel>{label}</FormLabel>
        <Button type="button" variant="outline" size="sm" onClick={() => append("")} className="h-7 text-xs">
          <Plus className="w-3 h-3 mr-1" /> Add
        </Button>
      </div>
      <div className="space-y-2">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <FormField
              control={control}
              name={`${name}.${index}`}
              render={({ field }) => (
                <FormControl>
                  <Input {...field} placeholder={`Enter ${label.toLowerCase()} item`} />
                </FormControl>
              )}
            />
            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} className="h-9 w-9 shrink-0 text-muted-foreground hover:text-destructive">
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function CasinosManager() {
  const { data: casinos, isLoading } = useCasinos();
  const { mutate: createCasino } = useCreateCasino();
  const { mutate: updateCasino } = useUpdateCasino();
  const { mutate: deleteCasino } = useDeleteCasino();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<InsertCasino>({
    resolver: zodResolver(insertCasinoSchema),
    defaultValues: {
      title: "",
      slug: "",
      rating: 90,
      content: "",
      isFeatured: false,
      pros: [],
      cons: [],
      license: "",
      paymentMethods: "",
    }
  });

  const onSubmit = (data: InsertCasino) => {
    if (editingId) {
      updateCasino({ id: editingId, ...data }, {
        onSuccess: () => {
          setIsOpen(false);
          setEditingId(null);
          form.reset();
          toast({ title: "Success", description: "Casino updated successfully" });
        },
        onError: (err) => {
          toast({ title: "Error", description: err.message, variant: "destructive" });
        }
      });
    } else {
      createCasino(data, {
        onSuccess: () => {
          setIsOpen(false);
          form.reset();
          toast({ title: "Success", description: "Casino created successfully" });
        },
        onError: (err) => {
          toast({ title: "Error", description: err.message, variant: "destructive" });
        }
      });
    }
  };

  const handleEdit = (casino: Casino) => {
    setEditingId(casino.id);
    form.reset({
      title: casino.title,
      slug: casino.slug,
      rating: casino.rating,
      content: casino.content,
      isFeatured: casino.isFeatured || false,
      pros: casino.pros || [],
      cons: casino.cons || [],
      license: casino.license || "",
      paymentMethods: casino.paymentMethods || "",
      affiliateLink: casino.affiliateLink || "",
      imageUrl: casino.imageUrl || "",
    });
    setIsOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) {
      deleteCasino(id, {
        onSuccess: () => toast({ title: "Deleted", description: "Casino removed" })
      });
    }
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button 
          onClick={() => {
            setEditingId(null);
            form.reset({
              title: "",
              slug: "",
              rating: 90,
              content: "",
              isFeatured: false,
              pros: [],
              cons: [],
              license: "",
              paymentMethods: "",
            });
            setIsOpen(true);
          }} 
          className="gap-2 bg-primary text-primary-foreground"
        >
          <Plus className="w-4 h-4" /> Add Casino
        </Button>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Casino" : "Add New Casino"}</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Slug</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content (HTML)</FormLabel>
                      <FormControl><Textarea className="h-32" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-6">
                  <ProsConsEditor control={form.control} name="pros" label="Pros" />
                  <ProsConsEditor control={form.control} name="cons" label="Cons" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="license"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>License</FormLabel>
                        <FormControl><Input {...field} value={field.value || ""} placeholder="e.g. Curacao" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="paymentMethods"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Payment Methods</FormLabel>
                        <FormControl><Input {...field} value={field.value || ""} placeholder="e.g. Visa, BTC, ETH" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image URL</FormLabel>
                      <FormControl><Input {...field} value={field.value || ""} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="rating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rating (0-100)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            {...field} 
                            onChange={e => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="affiliateLink"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Affiliate Link</FormLabel>
                        <FormControl><Input {...field} value={field.value || ""} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="isFeatured"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-white/10 p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value || false}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Feature on Homepage</FormLabel>
                      </div>
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full">
                  {editingId ? "Update Casino" : "Create Casino"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-xl border border-white/5 bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead>Title</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={3} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : casinos?.map((casino) => (
              <TableRow key={casino.id} className="border-white/5 hover:bg-white/5">
                <TableCell className="font-medium text-white">{casino.title}</TableCell>
                <TableCell className="text-white">{casino.rating}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-white"
                    onClick={() => handleEdit(casino)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(casino.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function PostsManager() {
  const { data: posts, isLoading } = usePosts();
  const { mutate: createPost } = useCreatePost();
  const { mutate: updatePost } = useUpdatePost();
  const { mutate: deletePost } = useDeletePost();
  const { toast } = useToast();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<InsertPost>({
    resolver: zodResolver(insertPostSchema),
    defaultValues: {
      title: "",
      slug: "",
      category: "Guide",
      content: "",
      imageUrl: "",
    }
  });

  const handleEdit = (post: Post) => {
    setEditingId(post.id);
    form.reset({
      title: post.title,
      slug: post.slug,
      category: post.category,
      content: post.content,
      imageUrl: post.imageUrl || "",
      metaTitle: post.metaTitle || "",
      metaDescription: post.metaDescription || "",
      published: post.published || false,
    });
    setIsCreateOpen(true);
  };

  const onSubmit = (data: InsertPost) => {
    if (editingId) {
      updatePost({ id: editingId, ...data }, {
        onSuccess: () => {
          setIsCreateOpen(false);
          setEditingId(null);
          form.reset();
          toast({ title: "Success", description: "Post updated successfully" });
        },
        onError: (err) => {
          toast({ title: "Error", description: err.message, variant: "destructive" });
        }
      });
    } else {
      createPost(data, {
        onSuccess: () => {
          setIsCreateOpen(false);
          form.reset();
          toast({ title: "Success", description: "Post created successfully" });
        },
        onError: (err) => {
          toast({ title: "Error", description: err.message, variant: "destructive" });
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) {
      deletePost(id, {
        onSuccess: () => toast({ title: "Deleted", description: "Post removed" })
      });
    }
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Dialog open={isCreateOpen} onOpenChange={(open) => {
          setIsCreateOpen(open);
          if (!open) {
            setEditingId(null);
            form.reset({
              title: "",
              slug: "",
              category: "Guide",
              content: "",
              imageUrl: "",
            });
          }
        }}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-primary text-primary-foreground"><Plus className="w-4 h-4" /> Add Post</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Post" : "Add New Post"}</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Slug</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content (HTML)</FormLabel>
                      <FormControl><Textarea className="h-48" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image URL</FormLabel>
                      <FormControl><Input {...field} value={field.value || ""} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full">{editingId ? "Update Post" : "Create Post"}</Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-xl border border-white/5 bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={3} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : posts?.map((post) => (
              <TableRow key={post.id} className="border-white/5 hover:bg-white/5">
                <TableCell className="font-medium text-white">{post.title}</TableCell>
                <TableCell className="text-white">{post.category}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-white"
                    onClick={() => handleEdit(post)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(post.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function SlotsManager() {
  const { data: slots, isLoading } = useSlots();
  const { mutate: createSlot } = useCreateSlot();
  const { mutate: updateSlot } = useUpdateSlot();
  const { mutate: deleteSlot } = useDeleteSlot();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<InsertSlot>({
    resolver: zodResolver(insertSlotSchema),
    defaultValues: {
      title: "",
      slug: "",
      provider: "",
      rtp: "96.0%",
      volatility: "High",
      content: "",
      rating: 80,
      isFeatured: false,
      pros: [],
      cons: [],
    }
  });

  const onSubmit = (data: InsertSlot) => {
    if (editingId) {
      updateSlot({ id: editingId, ...data }, {
        onSuccess: () => {
          setIsOpen(false);
          setEditingId(null);
          form.reset();
          toast({ title: "Success", description: "Slot updated successfully" });
        },
        onError: (err) => {
          toast({ title: "Error", description: err.message, variant: "destructive" });
        }
      });
    } else {
      createSlot(data, {
        onSuccess: () => {
          setIsOpen(false);
          form.reset();
          toast({ title: "Success", description: "Slot created successfully" });
        },
        onError: (err) => {
          toast({ title: "Error", description: err.message, variant: "destructive" });
        }
      });
    }
  };

  const handleEdit = (slot: Slot) => {
    setEditingId(slot.id);
    form.reset({
      title: slot.title,
      slug: slot.slug,
      provider: slot.provider,
      rtp: slot.rtp,
      volatility: slot.volatility,
      content: slot.content,
      rating: slot.rating,
      isFeatured: slot.isFeatured || false,
      pros: slot.pros || [],
      cons: slot.cons || [],
      maxWin: slot.maxWin || "",
      imageUrl: slot.imageUrl || "",
      affiliateLink: slot.affiliateLink || "",
    });
    setIsOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) {
      deleteSlot(id, {
        onSuccess: () => toast({ title: "Deleted", description: "Slot removed" })
      });
    }
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button 
          onClick={() => {
            setEditingId(null);
            form.reset({
              title: "",
              slug: "",
              provider: "",
              rtp: "96.0%",
              volatility: "High",
              content: "",
              rating: 80,
              isFeatured: false,
              pros: [],
              cons: [],
            });
            setIsOpen(true);
          }} 
          className="gap-2 bg-primary text-primary-foreground"
        >
          <Plus className="w-4 h-4" /> Add Slot
        </Button>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Slot" : "Add New Slot"}</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Slug</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="provider"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Provider</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="rtp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>RTP</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="volatility"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Volatility</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="maxWin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Max Win</FormLabel>
                        <FormControl><Input {...field} value={field.value || ""} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content (HTML)</FormLabel>
                      <FormControl><Textarea className="h-32" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-6">
                  <ProsConsEditor control={form.control} name="pros" label="Pros" />
                  <ProsConsEditor control={form.control} name="cons" label="Cons" />
                </div>

                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image URL</FormLabel>
                      <FormControl><Input {...field} value={field.value || ""} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rating (0-100)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          {...field} 
                          onChange={e => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isFeatured"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-white/10 p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value || false}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Feature on Homepage</FormLabel>
                      </div>
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full">
                  {editingId ? "Update Slot" : "Create Slot"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-xl border border-white/5 bg-card overflow-hidden text-white">
        <Table>
          <TableHeader>
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground">Title</TableHead>
              <TableHead className="text-muted-foreground">Provider</TableHead>
              <TableHead className="text-muted-foreground">RTP</TableHead>
              <TableHead className="text-muted-foreground">Rating</TableHead>
              <TableHead className="text-right text-muted-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : slots?.map((slot) => (
              <TableRow key={slot.id} className="border-white/5 hover:bg-white/5">
                <TableCell className="font-medium text-white">{slot.title}</TableCell>
                <TableCell className="text-white">{slot.provider}</TableCell>
                <TableCell className="text-white">{slot.rtp}</TableCell>
                <TableCell className="text-white">{slot.rating}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-white"
                    onClick={() => handleEdit(slot)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(slot.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
