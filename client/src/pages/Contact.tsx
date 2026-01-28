import { Layout } from "@/components/Layout";
import { Button } from "@/components/Button";
import { useSendMessage } from "@/hooks/use-messages";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Contact() {
  const { mutate, isPending } = useSendMessage();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertMessage) => {
    mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif mb-8">Свяжитесь с нами</h1>
            <p className="text-xl font-light text-muted-foreground mb-12">
              У вас есть проект? Давайте обсудим его. Заполните форму, и мы свяжемся с вами в течение 24 часов.
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">Email</h3>
                <p className="text-2xl font-serif">hello@portfolio.ru</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">Телефон</h3>
                <p className="text-2xl font-serif">+7 (999) 123-45-67</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">Адрес</h3>
                <p className="text-2xl font-serif">Москва, Россия</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-black/5 border border-border/50"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Имя</label>
                <input
                  {...form.register("name")}
                  className="w-full px-4 py-3 rounded-xl bg-secondary/30 border-2 border-transparent focus:border-primary focus:bg-background transition-all outline-none"
                  placeholder="Иван Иванов"
                />
                {form.formState.errors.name && (
                  <p className="text-sm text-destructive ml-1">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Email</label>
                <input
                  {...form.register("email")}
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-secondary/30 border-2 border-transparent focus:border-primary focus:bg-background transition-all outline-none"
                  placeholder="ivan@example.com"
                />
                {form.formState.errors.email && (
                  <p className="text-sm text-destructive ml-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Сообщение</label>
                <textarea
                  {...form.register("message")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-secondary/30 border-2 border-transparent focus:border-primary focus:bg-background transition-all outline-none resize-none"
                  placeholder="Расскажите о вашем проекте..."
                />
                {form.formState.errors.message && (
                  <p className="text-sm text-destructive ml-1">{form.formState.errors.message.message}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  "Отправить сообщение"
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
