import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { userDetailsSchema, type UserDetails } from "@shared/schema";
import { useState } from "react";
import { useLocation } from "wouter";
import { ConditionalModal } from "@/components/conditional-modal";

export default function UserDetailsPage() {
  const [, setLocation] = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'college' | 'other'>('college');

  const form = useForm<UserDetails>({
    resolver: zodResolver(userDetailsSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      profession: undefined,
      organization: "",
    },
  });

  const profession = form.watch("profession");

  const handleProfessionChange = (value: string) => {
    form.setValue("profession", value as UserDetails["profession"]);
    form.setValue("organization", "");
    
    if (value === "student") {
      setModalType('college');
      setShowModal(true);
    } else if (value === "other") {
      setModalType('other');
      setShowModal(true);
    }
  };

  const handleModalSave = (value: string) => {
    form.setValue("organization", value);
    setShowModal(false);
  };

  const onSubmit = (data: UserDetails) => {
    localStorage.setItem("assessmentUserDetails", JSON.stringify(data));
    setLocation("/industry-selection");
  };

  const showConditionalField = profession === "working-professional" || profession === "founder";

  return (
    <>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-bold" data-testid="text-page-title">Tell Us About Yourself</h2>
          <p className="text-xl text-muted-foreground" data-testid="text-page-description">
            We'll personalize your experience based on your background
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your full name" 
                            {...field} 
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input 
                            type="tel" 
                            placeholder="+1 (555) 123-4567" 
                            {...field} 
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address *</FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="your.email@example.com" 
                          {...field} 
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="profession"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Profession *</FormLabel>
                      <Select onValueChange={handleProfessionChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-profession">
                            <SelectValue placeholder="Select your profession" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="student" data-testid="option-student">Student</SelectItem>
                          <SelectItem value="working-professional" data-testid="option-working-professional">Working Professional</SelectItem>
                          <SelectItem value="founder" data-testid="option-founder">Founder</SelectItem>
                          <SelectItem value="other" data-testid="option-other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {showConditionalField && (
                  <FormField
                    control={form.control}
                    name="organization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Organization Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your organization" 
                            {...field} 
                            data-testid="input-organization"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <div className="pt-6">
                  <Button 
                    type="submit" 
                    className="w-full py-4 text-lg font-medium"
                    data-testid="button-next"
                  >
                    Next Step
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2" data-testid="text-privacy-notice">
            <ShieldCheck className="w-4 h-4" />
            Your information is used solely for assessment personalization and will not be shared with third parties.
          </p>
        </div>
      </div>

      <ConditionalModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleModalSave}
        type={modalType}
      />
    </>
  );
}
