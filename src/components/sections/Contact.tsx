import { useState } from 'react'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

const formSchema = z.object({
  name: z.string().min(2, 'Nome é obrigatório'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(10, 'Telefone inválido'),
  company: z.string().optional(),
  message: z.string().min(10, 'A mensagem deve ter pelo menos 10 caracteres'),
})

export function Contact() {
  const { ref, isInView } = useInView()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      console.log(values)
      setIsSubmitting(false)
      toast.success('Mensagem enviada com sucesso!', {
        description: 'Nossa equipe de RI entrará em contato em breve.',
      })
      form.reset()
    }, 1500)
  }

  return (
    <section
      id="contato"
      className="py-24 bg-muted/20 relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 max-w-4xl">
        <div className={cn('text-center mb-12 opacity-0', isInView && 'animate-fade-in-up')}>
          <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
            Contato
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Relacionamento com <span className="text-primary">Investidores</span>
          </h2>
          <p className="text-muted-foreground text-lg font-light">
            Preencha o formulário abaixo para acessar informações restritas ou iniciar uma conversa
            com nossos executivos.
          </p>
        </div>

        <div
          className={cn(
            'bg-white border border-border/50 rounded-[2rem] p-8 md:p-12 shadow-xl opacity-0',
            isInView && 'animate-fade-in-up',
          )}
          style={{ animationDelay: '200ms' }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Nome Completo</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Seu nome"
                          {...field}
                          className="bg-muted/20 border-border h-12 rounded-xl focus-visible:ring-primary shadow-sm"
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
                      <FormLabel className="text-foreground">E-mail Corporativo</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="seu@email.com"
                          {...field}
                          className="bg-muted/20 border-border h-12 rounded-xl focus-visible:ring-primary shadow-sm"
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
                      <FormLabel className="text-foreground">Telefone</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="(11) 99999-9999"
                          {...field}
                          className="bg-muted/20 border-border h-12 rounded-xl focus-visible:ring-primary shadow-sm"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">
                        Empresa / Instituição (Opcional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nome da empresa"
                          {...field}
                          className="bg-muted/20 border-border h-12 rounded-xl focus-visible:ring-primary shadow-sm"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-foreground">Mensagem / Interesse</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descreva seu interesse em nossos projetos..."
                        className="min-h-[150px] bg-muted/20 border-border shadow-sm rounded-xl resize-none focus-visible:ring-primary p-4"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg h-14 rounded-full hover:scale-[1.02] transition-transform shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  )
}
