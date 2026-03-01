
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

export function DataEntryForm() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "डेटा सबमिट किया गया",
      description: "सुरक्षा बल विवरण सफलतापूर्वक अपडेट कर दिया गया है।",
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-primary text-background hover:bg-primary/90 font-bold">
          <Plus className="w-4 h-4 mr-2" /> नई तैनाती / डेटा एंट्री
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-white/10 sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-primary font-headline flex items-center gap-2">
            <FileText className="w-5 h-5" />
            सुरक्षा बल डेटा एंट्री फॉर्म
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            नए सुरक्षा बल का विवरण दर्ज करें या वर्तमान तैनाती अपडेट करें।
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="forceName">बल का नाम</Label>
            <Input id="forceName" placeholder="e.g. ITBP, BSF" className="bg-background/50 border-white/10" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sanctioned">स्वीकृत संख्या</Label>
              <Input id="sanctioned" type="number" placeholder="0" className="bg-background/50 border-white/10" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deployed">तैनात संख्या</Label>
              <Input id="deployed" type="number" placeholder="0" className="bg-background/50 border-white/10" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="posts">सीमा चौकियां</Label>
              <Input id="posts" type="number" placeholder="0" className="bg-background/50 border-white/10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aircraft">हेलिकॉप्टर/विमान</Label>
              <Input id="aircraft" type="number" placeholder="0" className="bg-background/50 border-white/10" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="mission">वर्तमान अभियान</Label>
            <Input id="mission" placeholder="अभियान का नाम दर्ज करें" className="bg-background/50 border-white/10" />
          </div>
          <DialogFooter className="pt-4">
            <Button type="submit" className="w-full bg-primary text-background hover:bg-primary/90 font-bold">
              सबमिट करें
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
