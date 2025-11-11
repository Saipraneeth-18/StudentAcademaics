"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlusCircle, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { departments, users } from "@/lib/data";
import { automateProjectSetup } from "@/ai/flows/automate-project-setup";

const FormSchema = z.object({
  initiativeDescription: z.string().min(10, "Description must be at least 10 characters."),
  departmentsInvolved: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one department.",
  }),
});

export default function NewInitiativeDialog() {
  const [open, setOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      initiativeDescription: "",
      departmentsInvolved: [],
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsSubmitting(true);
    try {
      // In a real app, you would use the authenticated user's name
      const educatorName = users[0].name; 
      const departmentNames = data.departmentsInvolved
        .map(deptId => departments.find(d => d.id === deptId)?.name)
        .filter(Boolean)
        .join(', ');

      const result = await automateProjectSetup({
        initiativeDescription: data.initiativeDescription,
        departmentsInvolved: departmentNames,
        educatorName,
      });

      console.log("AI Project Setup Result:", result);

      toast({
        title: "Initiative Created!",
        description: "Your new collaboration project has been set up.",
        variant: "success",
      });
      
      // In a real app, you would create a new initiative in the DB
      // and redirect to its page, e.g., router.push(`/initiatives/${newId}`);
      // For this demo, we just close the dialog.
      setOpen(false);
      form.reset();

    } catch (error) {
      console.error("Failed to setup project:", error);
      toast({
        title: "Error",
        description: "Failed to create the initiative. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> New Initiative
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Propose New Initiative</DialogTitle>
          <DialogDescription>
            Let our AI assistant help you set up a new cross-departmental collaboration.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="initiativeDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initiative Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A joint course on AI ethics between Computer Science and Philosophy..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Provide a detailed description of your proposed initiative.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="departmentsInvolved"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel>Involved Departments</FormLabel>
                    <FormDescription>
                      Select the primary departments for this collaboration.
                    </FormDescription>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {departments.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="departmentsInvolved"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-3 hover:bg-accent hover:text-accent-foreground has-[[data-state=checked]]:bg-accent"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal w-full cursor-pointer">
                                {item.name}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Automate Project Setup"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
