import React from 'react';
import groupBg from '@/assets/img/group.png';

const ourStoryCMS = {
    subtitle: 'Our story',
    title: 'Why We Built Pantheon Points',
    story: `<p>After spending hours toggling between airline websites to compare award availability, we knew there had to be a better way. Every trip meant logging into United, then Delta, then American, searching the same route over and over, hoping to find a decent redemption rate.</p>
    <p>We'd find a flight for 80K points on one site, then discover the same route for 50K on another. Or worse, we'd miss cheaper alternatives from nearby airports entirely because who has time to manually check Newark, JFK, and LaGuardia separately?</p>
    <p>The breaking point came when we realized we'd burned 120,000 points on a flight that—had we known to check one connecting route—would have cost 65,000. That's when we decided to build the tool we wish we'd had all along.</p>`
}

const ourVisionCMS = {
    subtitle: "HOW WE'RE DIFFERENT",
    title: "Award Travel Shouldn't Require a PhD",
    story: `<p>We built Pantheon Points to do the work that expert travelers spend hours doing manually and to show results in a single search. Our SaverAI engine searches thousands of route combinations across every major airline program, identifies cheaper alternatives from nearby airports, and recommends the best options based on your available points while still showing you every possibility.</p> <p>Unlike cash-fare search engines like Google Flights or Kayak, Pantheon Points is a travel rewards optimizer built exclusively for award flight search. We understand loyalty programs, transfer partners, and the quirks of award availability because we've lived them.</p> <p>We're upfront about what we know for certain and what we're estimating. You see live rates when airlines publish them, and AI estimates when they don't; always labeled.</p>`
}

const ourMissionCMS = {
    subtitle: "OUR MISSION",
    title: "Travel More Without Spending More.",
    story: `<p>Maximizing points and miles was an insider's game, so complicated and time-consuming that only dedicated hobbyists and frequent flyers could master it. We're changing that</p> <p>Whether you're booking your first award trip or your fiftieth, Pantheon Points levels the playing field. We help you find cheap flights with points and book credit card points flights that maximize every mile you've earned.</p> <p>We're travelers ourselves. We know the thrill of booking business class to Tokyo for a fraction of the cash price. And we know that when you save 40,000 points on one trip, that's another vacation waiting to happen.</p>`
}

const OurStory = () => {
    return (
        <section
            className="relative bg-no-repeat bg-cover bg-center py-16 lg:py-24"
            style={{
                backgroundImage: `url(${groupBg})`,
            }}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <TitleSection title={ourStoryCMS.title} subtitle={ourStoryCMS.subtitle} />
                    <ContentSection content={ourStoryCMS?.story} />
                </div>
                <div className="mb-16">
                    <TitleSection title={ourVisionCMS.title} subtitle={ourVisionCMS.subtitle} />
                    <ContentSection content={ourVisionCMS?.story} />
                </div>
                <div>
                    <TitleSection title={ourMissionCMS.title} subtitle={ourMissionCMS.subtitle} />
                    <ContentSection content={ourMissionCMS?.story} />
                </div>
            </div>
        </section>
    );
};

export default OurStory;

function TitleSection({ title, subtitle }) {
    return (
        <div className="mb-6">
            <p className="text-sm tracking-widest uppercase text-teal text-center mb-2">{subtitle}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-primary leading-tight text-center">{title}</h2>
        </div>
    );
}

function ContentSection({ content }) {
    return (
        <div className="flex justify-center">
            <div
                className="text-base text-muted-foreground leading-relaxed text-center max-w-3xl [&>p]:mb-4 [&>p:last-child]:mb-0"
                dangerouslySetInnerHTML={{ __html: content }}
            />
        </div>
    );
}
