import { useState, useEffect, useCallback } from 'react'
import { Star } from 'lucide-react'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
} from '@/components/ui/carousel'

const testimonials = [
    {
        id: 1,
        rating: 5,
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero.",
        name: "Annette Black",
        position: "Position, Company name",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        id: 2,
        rating: 5,
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero.",
        name: "Savannah Nguyen",
        position: "Position, Company name",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
        id: 3,
        rating: 5,
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero.",
        name: "John Smith",
        position: "Position, Company name",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        id: 4,
        rating: 5,
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero.",
        name: "Emily Johnson",
        position: "Position, Company name",
        avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    },
]

function TestimonialsSection() {
    const [api, setApi] = useState(null)
    const [current, setCurrent] = useState(0)
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!api) return

        setCount(api.scrollSnapList().length)
        setCurrent(api.selectedScrollSnap())

        api.on('select', () => {
            setCurrent(api.selectedScrollSnap())
        })
    }, [api])

    const scrollTo = useCallback((index) => {
        api?.scrollTo(index)
    }, [api])

    return (
        <section className="py-16 lg:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <p className="text-teal text-sm font-medium tracking-widest uppercase mb-2">
                        TESTIMONIALS
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-primary">
                        See How Much Travelers Are Saving
                    </h2>
                </div>

                {/* Testimonials Carousel */}
                <Carousel
                    setApi={setApi}
                    opts={{
                        align: 'start',
                        loop: true,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {testimonials.map((testimonial) => (
                            <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2">
                                <TestimonialCard testimonial={testimonial} />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex left-0 -translate-x-4 lg:-translate-x-12 w-10 h-10 border-gray-200 hover:border-teal hover:bg-gray-50 transition-all duration-300" />
                    <CarouselNext className="hidden md:flex right-0 translate-x-4 lg:translate-x-12 w-10 h-10 border-gray-200 hover:border-teal hover:bg-gray-50 transition-all duration-300" />
                </Carousel>

                {/* Dots Pagination */}
                <div className="flex justify-center gap-2 mt-10">
                    {Array.from({ length: count }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => scrollTo(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                                index === current ? 'bg-primary scale-110' : 'bg-gray-300 hover:bg-gray-400'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

function TestimonialCard({ testimonial }) {
    return (
        <div className="flex flex-col items-center text-center">
            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
            </div>

            {/* Quote */}
            <p className="text-muted-foreground text-sm italic leading-relaxed mb-6">
                "{testimonial.quote}"
            </p>

            {/* Avatar */}
            <div className="w-14 h-14 rounded-full overflow-hidden mb-3 ring-4 ring-gray-100">
                <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Name */}
            <h4 className="text-primary font-semibold text-base mb-1">
                {testimonial.name}
            </h4>

            {/* Position */}
            <p className="text-muted-foreground text-sm">
                {testimonial.position}
            </p>
        </div>
    )
}

export default TestimonialsSection
