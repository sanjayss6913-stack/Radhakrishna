import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Train, Calendar, Search, User, BookOpen } from "lucide-react";

export default function BangaloreCityGuide() {
  const [page, setPage] = useState("home");

  const pages = {
    home: (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">Welcome to Explore Bangalore</h2>
        <p>Your complete digital guide to Bangalore city.</p>
      </div>
    ),

    bestPlaces: (
      <Article
        title="Best Places in Bangalore"
        content={`Bangalore offers a mix of history, greenery, and modern attractions. Top places include Lalbagh Botanical Garden, Cubbon Park, Bangalore Palace, and Bannerghatta National Park. These locations are perfect for tourists and locals seeking relaxation and sightseeing.`}
      />
    ),

    metroGuide: (
      <Article
        title="Bangalore Metro Guide"
        content={`Namma Metro is the fastest way to travel across Bangalore. The Purple Line connects Whitefield to Challaghatta, while the Green Line runs from Nagasandra to Silk Institute. Use metro cards for cheaper travel and avoid peak-hour traffic.`}
      />
    ),

    restaurants: (
      <Article
        title="Top Restaurants in Bangalore"
        content={`Popular restaurants include Vidyarthi Bhavan for dosa, MTR for traditional meals, and many cafes in Indiranagar and Koramangala. Bangalore is known for diverse cuisines including South Indian, North Indian, and international food.`}
      />
    ),

    weekend: (
      <Article
        title="Things To Do This Weekend"
        content={`Explore parks, attend live music events, visit malls like Orion Mall, or take short trips to Nandi Hills. Weekend flea markets and tech meetups are common in Bangalore.`}
      />
    ),

    areas: (
      <Article
        title="Areas Guide: Indiranagar & Whitefield"
        content={`Indiranagar is famous for nightlife, cafes, and shopping streets. Whitefield is a major IT hub with modern apartments and tech parks. Both areas offer excellent lifestyle options depending on work and social preferences.`}
      />
    ),

    parks: (
      <Article
        title="Best Parks in Bangalore"
        content={`Top parks include Cubbon Park, Lalbagh Botanical Garden, JP Park, and Bugle Rock Park. These green spaces are ideal for jogging, photography, and family outings.`}
      />
    ),

    freePlaces: (
      <Article
        title="Free Places to Visit in Bangalore"
        content={`You can explore Cubbon Park, church streets, public lakes, art galleries, and local markets without spending money. Many temples and walking streets are also free to visit.`}
      />
    ),

    travelGuide: (
      <Article
        title="Bangalore Travel Guide 2026"
        content={`Bangalore continues to grow as India’s tech capital. Visitors should explore parks, food streets, cultural centers, and nearby hill stations. Metro expansion makes travel easier in 2026.`}
      />
    ),

    students: (
      <Article
        title="Is Bangalore Expensive for Students?"
        content={`Bangalore can be affordable if students share accommodation and use public transport. Monthly costs range from ₹10,000–₹20,000 depending on lifestyle and area.`}
      />
    ),
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 justify-between items-center p-4">
          <h1 className="text-xl font-bold">Explore Bangalore</h1>
          <div className="flex flex-wrap gap-2">
            <NavBtn label="Home" onClick={() => setPage("home")} />
            <NavBtn label="Best Places" onClick={() => setPage("bestPlaces")} />
            <NavBtn label="Metro Guide" onClick={() => setPage("metroGuide")} />
            <NavBtn label="Restaurants" onClick={() => setPage("restaurants")} />
            <NavBtn label="Weekend" onClick={() => setPage("weekend")} />
            <NavBtn label="Areas" onClick={() => setPage("areas")} />
            <NavBtn label="Parks" onClick={() => setPage("parks")} />
            <NavBtn label="Free Places" onClick={() => setPage("freePlaces")} />
            <NavBtn label="Travel 2026" onClick={() => setPage("travelGuide")} />
            <NavBtn label="Students" onClick={() => setPage("students")} />
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="max-w-4xl mx-auto p-6">{pages[page]}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 text-center mt-10">
        <p>© 2026 Explore Bangalore</p>
      </footer>
    </div>
  );
}

function NavBtn({ label, onClick }) {
  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      <BookOpen className="w-4 h-4 mr-1" /> {label}
    </Button>
  );
}

function Article({ title, content }) {
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="leading-relaxed">{content}</p>
      </CardContent>
    </Card>
  );
}
