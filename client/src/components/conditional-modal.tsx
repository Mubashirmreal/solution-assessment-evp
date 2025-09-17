import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap } from "lucide-react";
import { useState } from "react";

interface ConditionalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (value: string) => void;
  type: 'college' | 'other';
}

export function ConditionalModal({ isOpen, onClose, onSave, type }: ConditionalModalProps) {
  const [value, setValue] = useState("");

  const handleSave = () => {
    if (value.trim()) {
      onSave(value.trim());
      setValue("");
    }
  };

  const handleClose = () => {
    setValue("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md" data-testid="conditional-modal">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" data-testid="modal-icon" />
            </div>
          </div>
          <DialogTitle className="text-center text-xl font-semibold" data-testid="modal-title">
            {type === 'college' ? 'College Information' : 'Profession Details'}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="text-center text-sm text-muted-foreground" data-testid="modal-description">
            {type === 'college' 
              ? 'Please enter your college or university name'
              : 'Please specify your profession'
            }
          </div>
          <div className="space-y-2">
            <Label htmlFor="modal-input">
              {type === 'college' ? 'College Name' : 'Profession'}
            </Label>
            <Input
              id="modal-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={type === 'college' ? 'Enter your college name' : 'Specify your profession'}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && value.trim()) {
                  handleSave();
                }
              }}
              data-testid="input-modal-value"
            />
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1"
              data-testid="button-modal-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!value.trim()}
              className="flex-1"
              data-testid="button-modal-save"
            >
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
