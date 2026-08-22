import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Loader2, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const downloadFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().min(1, "Company name is required"),
  role: z.string().optional(),
});

type DownloadFormData = z.infer<typeof downloadFormSchema>;

interface DownloadGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  resourceTitle: string;
  resourceId: string;
  requireRole?: boolean;
}

export default function DownloadGateModal({ 
  isOpen, 
  onClose, 
  resourceTitle,
  resourceId,
  requireRole = false,
}: DownloadGateModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DownloadFormData>({
    resolver: zodResolver(downloadFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      role: "",
    },
  });

  const downloadMutation = useMutation({
    mutationFn: async (data: DownloadFormData & { resourceId: string }) => {
      const response = await apiRequest("POST", "/api/download-resource", data);
      return response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const onSubmit = (data: DownloadFormData) => {
    downloadMutation.mutate({ ...data, resourceId });
  };

  const handleClose = () => {
    setSubmitted(false);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={handleClose}
      />
      <div className="relative bg-background border border-border w-full max-w-md mx-4 p-8">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          data-testid="button-close-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">Check Your Email</h3>
            <p className="text-muted-foreground mb-6">
              We've sent "{resourceTitle}" to your email address. It should arrive within a few minutes.
            </p>
            <Button onClick={handleClose} data-testid="button-done">
              Done
            </Button>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-bold mb-2">Get Your Free Resource</h3>
            <p className="text-muted-foreground mb-6">
              Enter your details below and we'll email you "{resourceTitle}" right away.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  {...register("name")}
                  className="mt-1"
                  data-testid="input-download-name"
                />
                {errors.name && (
                  <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  {...register("email")}
                  className="mt-1"
                  data-testid="input-download-email"
                />
                {errors.email && (
                  <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  placeholder="Your company name"
                  {...register("company")}
                  className="mt-1"
                  data-testid="input-download-company"
                />
                {errors.company && (
                  <p className="text-sm text-red-500 mt-1">{errors.company.message}</p>
                )}
              </div>

              {requireRole && (
                <div>
                  <Label htmlFor="role">Job Title or Role</Label>
                  <Input
                    id="role"
                    placeholder="Your job title or role"
                    {...register("role", { required: "Job title or role is required" })}
                    className="mt-1"
                    data-testid="input-download-role"
                  />
                  {errors.role && (
                    <p className="text-sm text-red-500 mt-1">{errors.role.message}</p>
                  )}
                </div>
              )}

              {downloadMutation.isError && (
                <p className="text-sm text-red-500">
                  Something went wrong. Please try again.
                </p>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={downloadMutation.isPending || !resourceId}
                data-testid="button-submit-download"
              >
                {downloadMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Me The Resource"
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
