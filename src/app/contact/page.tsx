"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import React from "react"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
})

const ContactPage = () => {
    const [submitted, setSubmitted] = React.useState(false)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    })
    
    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
        setSubmitted(true)
        form.reset();
    }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section id="contact-us" className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">Contact Us</h1>
                <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                    Have questions or need support? Reach out to us. Our team is here to help you with any inquiries.
                </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-start">
                <Card>
                    <CardHeader>
                        <CardTitle>Send us a Message</CardTitle>
                        <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       {submitted ? (
                            <div className="flex flex-col items-center justify-center p-8 text-center bg-secondary/30 rounded-lg">
                                <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                                <h3 className="text-2xl font-bold font-headline mb-2">Message Sent!</h3>
                                <p className="text-muted-foreground">Thank you for contacting us. We will get back to you shortly.</p>
                            </div>
                        ) : (
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Your Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="John Doe" {...field} />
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
                                    <FormLabel>Your Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="john.doe@example.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Your Message</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="How can we help you?" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Send Message</Button>
                            </form>
                        </Form>
                        )}
                    </CardContent>
                </Card>
                <div className="flex flex-col justify-center space-y-8 mt-8 lg:mt-0">
                    <div className="flex items-start">
                        <Mail className="h-8 w-8 text-primary mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-xl font-headline">Email Us</h3>
                            <p className="text-muted-foreground">support@888king.com</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <Phone className="h-8 w-8 text-primary mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-xl font-headline">Call Us</h3>
                            <p className="text-muted-foreground">+675 7123 4567</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <MapPin className="h-8 w-8 text-primary mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-bold text-xl font-headline">Visit Us</h3>
                            <p className="text-muted-foreground">123 Visionary Avenue, Port Moresby, NCD 121, Papua New Guinea</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default ContactPage;
