
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, FileText } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export function DataEntryForm({ labels }: { labels: Record<string, string> }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Data Submitted",
      description: "Security force details updated successfully.",
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-primary text-background hover:bg-primary/90 font-bold uppercase text-[10px] tracking-widest">
          <Plus className="w-4 h-4 mr-2" /> {labels.dataEntry}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-primary/20 sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-primary font-headline flex items-center gap-2 uppercase tracking-tight">
            <FileText className="w-5 h-5" />
            {labels.dataEntry} Form
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter new security force details or update current deployments.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="forceName">Force Name</Label>
            <Input id="forceName" placeholder="e.g. ITBP, BSF" className="bg-background/50 border-white/10 text-primary" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sanctioned">Sanctioned</Label>
              <Input id="sanctioned" type="number" placeholder="0" className="bg-background/50 border-white/10 text-primary" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deployed">Deployed</Label>
              <Input id="deployed" type="number" placeholder="0" className="bg-background/50 border-white/10 text-primary" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="posts">Border Posts</Label>
              <Input id="posts" type="number" placeholder="0" className="bg-background/50 border-white/10 text-primary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aircraft">Aircraft/Heli</Label>
              <Input id="aircraft" type="number" placeholder="0" className="bg-background/50 border-white/10 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="mission">Current Mission</Label>
            <Input id="mission" placeholder="Mission Name" className="bg-background/50 border-white/10 text-primary" />
          </div>
          <DialogFooter className="pt-4">
            <Button type="submit" className="w-full bg-primary text-background hover:bg-primary/90 font-bold uppercase tracking-widest">
              Submit Record
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
