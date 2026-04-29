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
import { interestOptions } from '@/lib/data'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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
  company: z.string().optional(),
  role: z.string().optional(),
  email: z.email('E-mail inválido'),
  phone: z.string().optional(),
  cityState: z.string().optional(),
  interest: z.string().min(1, 'Selecione um interesse'),
  message: z.string().min(10, 'A mensagem deve ter pelo menos 10 caracteres'),
})

export function Contact() {
  const { ref, isInView } = useInView()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      company: '',
      role: '',
      email: '',
      phone: '',
      cityState: '',
      interest: '',
      message: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setTimeout(() => {
      console.log(values)
      setIsSubmitting(false)
      toast.success('Mensagem enviada com sucesso!', {
        description: 'A equipe da Maxxima analisará o contato e retornará em breve.',
      })
      form.reset()
    }, 1500)
  }

  return (
    <section
      id="contato"
      className="py-16 md:py-24 bg-muted/20 relative"
      ref={ref as React.RefObject<HTMLDivElement>}
    >
      <div className="container relative z-10 max-w-4xl">
        <div
          className={cn('text-center mb-10 md:mb-12 opacity-0', isInView && 'animate-fade-in-up')}
        >
          <span className="text-primary font-semibold tracking-widest text-sm uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
            Contato
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-5 md:mb-6">
            Fale com a <span className="text-primary">Maxxima</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg font-light">
            Conte um pouco sobre a sua demanda. A equipe da Maxxima analisará o perfil do contato e
            retornará com o direcionamento mais adequado.
          </p>
        </div>

        <div
          className={cn(
            'bg-white border border-border/50 rounded-2xl md:rounded-[2rem] p-6 md:p-10 shadow-xl opacity-0',
            isInView && 'animate-fade-in-up',
          )}
          style={{ animationDelay: '200ms' }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Nome</FormLabel>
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
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Empresa opcional</FormLabel>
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
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Cargo opcional</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Seu cargo"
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
                      <FormLabel className="text-foreground">E-mail</FormLabel>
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
                      <FormLabel className="text-foreground">Telefone opcional</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="(81) 99999-9999"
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
                  name="cityState"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Cidade e estado opcional</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Recife, PE"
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
                  name="interest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Interesse principal</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-muted/20 border-border h-12 rounded-xl focus:ring-primary shadow-sm">
                            <SelectValue placeholder="Selecione uma opção" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {interestOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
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
                    <FormLabel className="text-foreground">Mensagem</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Conte um pouco sobre a sua demanda..."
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
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg h-14 rounded-full hover:shadow-xl transition-all duration-200 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  )
}
