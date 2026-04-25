import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from "lucide-react";

const waitlistFormSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  role: z.string().optional(),
});

type WaitlistFormValues = z.infer<typeof waitlistFormSchema>;

interface WaitlistModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productTitle: string;
  productId: string;
}

export default function WaitlistModal({
  open,
  onOpenChange,
  productTitle,
  productId,
}: WaitlistModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistFormSchema),
    defaultValues: { name: "", email: "", role: "" },
  });

  const mutation = useMutation({
    mutationFn: (data: WaitlistFormValues) =>
      apiRequest("POST", "/api/waitlist", {
        ...data,
        source: `${productId}-waitlist`,
      }),
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  function onSubmit(values: WaitlistFormValues) {
    mutation.mutate(values);
  }

  function handleClose(open: boolean) {
    if (!open) {
      setTimeout(() => {
        setSubmitted(false);
        form.reset();
      }, 300);
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-waitlist">
        {submitted ? (
          <div className="py-8 text-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-foreground mx-auto mb-6">
              <Check className="w-7 h-7 text-background" />
            </div>
            <h3 className="text-xl font-bold mb-3">You're on the list</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We'll email you as soon as <strong>{productTitle}</strong> is
              available. You've also been added to the BuildMoat newsletter.
            </p>
            <Button
              className="mt-8"
              onClick={() => handleClose(false)}
              data-testid="button-waitlist-close"
            >
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <p className="text-xs font-semibold tracking-[0.15em] text-muted-foreground uppercase mb-1">
                Coming Soon
              </p>
              <DialogTitle className="text-xl font-bold leading-snug">
                Join the Waiting List
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                Be the first to know when <strong className="text-foreground">{productTitle}</strong> launches.
                We'll notify you by email and add you to the BuildMoat newsletter.
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4 mt-2"
                data-testid="form-waitlist"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Jane Smith"
                          data-testid="input-waitlist-name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Work email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="jane@firm.co.uk"
                          data-testid="input-waitlist-email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Job title{" "}
                        <span className="text-muted-foreground font-normal">
                          (optional)
                        </span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Head of Compliance"
                          data-testid="input-waitlist-role"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {mutation.isError && (
                  <p className="text-sm text-destructive" data-testid="text-waitlist-error">
                    Something went wrong. Please try again.
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={mutation.isPending}
                  data-testid="button-waitlist-submit"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Joining...
                    </>
                  ) : (
                    "Join Waiting List"
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  No spam. Unsubscribe any time.
                </p>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
