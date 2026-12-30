const { connectDB } = require('../config/db');
const City = require('../models/City');

const CITY_BLOGS = {
  lucknow: {
    imageUrl: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Lucknow Cab Service & Outstation Travel Guide</h2>
<p>Welcome to the City of Nawabs! <strong>EAGLE CABS</strong> provides clean, sanitized, GPS-tracked cabs across Lucknow for Chaudhary Charan Singh Airport transfers, local sightseeing, and outstation road trips.</p>
<h3>Popular Attractions & Day Trips from Lucknow</h3>
<ul>
<li><strong>Bara Imambara & Chota Imambara</strong> – Iconic Mughal architecture and Bhool Bhulaiya maze.</li>
<li><strong>Rumi Darwaza & Hazratganj</strong> – Heritage evening drives and authentic Awadhi cuisine stops.</li>
<li><strong>Ayodhya Ram Mandir (135 km)</strong> – Smooth 2.5-hour highway cab ride for same-day darshan.</li>
<li><strong>Kanpur (90 km) & Varanasi (310 km)</strong> – Fixed one-way and round-trip fares with zero hidden charges.</li>
</ul>
<h3>Why Book With EAGLE CABS in Lucknow?</h3>
<p>24x7 dispatch support, police-verified chauffeurs, transparent per-km billing, and instant GST-ready invoices for corporate and family journeys.</p>`,
  },
  delhi: {
    imageUrl: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Delhi NCR Cab Service & Outstation Guide</h2>
<p>Travel smoothly across New Delhi, Noida, Gurgaon, and IGI Airport T1/T2/T3 with <strong>EAGLE CABS</strong>. Choose from Sedans, Ertiga MPVs, Innova Crysta SUVs, and 17-seater Tempo Travellers.</p>
<h3>Top Outstation Routes from Delhi</h3>
<ul>
<li><strong>Delhi to Agra (233 km)</strong> – Fast Yamuna Expressway same-day Taj Mahal tours.</li>
<li><strong>Delhi to Jaipur (280 km)</strong> – Smooth Pink City trips via NE-4 Expressway.</li>
<li><strong>Delhi to Chandigarh (250 km)</strong> – Executive highway transfers along NH-44.</li>
<li><strong>Delhi to Haridwar & Rishikesh (240 km)</strong> – Peaceful weekend Ganga Aarti getaways.</li>
</ul>`,
  },
  agra: {
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Agra Taxi Service — Taj Mahal & Heritage Tours</h2>
<p>Experience sunrise at the <strong>Taj Mahal</strong>, explore <strong>Agra Fort</strong>, and enjoy effortless highway transfers with <strong>EAGLE CABS</strong>.</p>
<h3>Must-Visit Places in & around Agra</h3>
<ul>
<li><strong>Taj Mahal & Mehtab Bagh</strong> – Early morning & sunset viewpoint pickups.</li>
<li><strong>Agra Fort & Fatehpur Sikri</strong> – Private AC cab with flexible photo stops.</li>
<li><strong>Mathura & Vrindavan</strong> – Same-day spiritual excursions with courteous chauffeurs.</li>
</ul>`,
  },
  jaipur: {
    imageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Jaipur Pink City Cab Service & Heritage Guide</h2>
<p>Explore royal forts, palaces, and vibrant bazaars across Jaipur with verified local chauffeurs from <strong>EAGLE CABS</strong>.</p>
<h3>Top Jaipur Sightseeing & Outstation Circuits</h3>
<ul>
<li><strong>Amber Fort, Jal Mahal & Nahargarh</strong> – Full-day private AC cab packages.</li>
<li><strong>City Palace, Hawa Mahal & Jantar Mantar</strong> – Door-to-door heritage sightseeing.</li>
<li><strong>Udaipur, Ajmer & Pushkar</strong> – Comfortable Rajasthan highway transfers at fixed rates.</li>
</ul>`,
  },
  chandigarh: {
    imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Chandigarh Cab Service — Gateway to Himachal</h2>
<p>Start your mountain adventure smoothly from Chandigarh Airport or Railway Station with hill-certified drivers from <strong>EAGLE CABS</strong>.</p>
<h3>Popular Routes from Chandigarh</h3>
<ul>
<li><strong>Chandigarh to Shimla (115 km)</strong> – Safe 3.5-hour ascent through pine valleys.</li>
<li><strong>Chandigarh to Manali (310 km)</strong> – Spacious Innova Crysta & Tempo Traveller rentals.</li>
<li><strong>Chandigarh to Amritsar (230 km)</strong> – Golden Temple & Wagah Border day trips.</li>
</ul>`,
  },
  ayodhya: {
    imageUrl: '/image%20copy%202.png',
    blogContent: `<h2>Ayodhya Ram Mandir Cab Service & Pilgrimage Guide</h2>
<p>Plan a peaceful, senior-friendly spiritual journey to <strong>Shri Ram Janmabhoomi</strong> with <strong>EAGLE CABS</strong>. Clean AC vehicles and respectful drivers available 24x7.</p>
<h3>Key Temple Stops & Connections</h3>
<ul>
<li><strong>Ram Mandir & Hanuman Garhi</strong> – Convenient drop & pickup near main corridors.</li>
<li><strong>Saryu Ghat Evening Aarti</strong> – Relaxed family-friendly local transfers.</li>
<li><strong>Varanasi (220 km) & Prayagraj (170 km)</strong> – Complete spiritual circuit cabs at upfront fares.</li>
</ul>`,
  },
  varanasi: {
    imageUrl: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Varanasi (Kashi) Cab Service & Travel Guide</h2>
<p>Discover the spiritual heart of India with reliable airport pickups, temple transfers, and outstation taxis from <strong>EAGLE CABS</strong>.</p>
<h3>Places to Visit in Varanasi</h3>
<ul>
<li><strong>Kashi Vishwanath Corridor & Dashashwamedh Ghat</strong> – Evening Ganga Aarti drop & pickup.</li>
<li><strong>Sarnath Buddhist Circuit</strong> – Calm half-day guided cab ride.</li>
<li><strong>Prayagraj (125 km) & Ayodhya (220 km)</strong> – Smooth intercity pilgrimage transfers.</li>
</ul>`,
  },
  prayagraj: {
    imageUrl: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Prayagraj Cab Service — Triveni Sangam & Intercity</h2>
<p>Book dependable AC taxis in Prayagraj for Triveni Sangam visits, airport drops, and highway trips across Uttar Pradesh.</p>
<ul>
<li><strong>Triveni Sangam & Bade Hanuman Mandir</strong> – Early morning spiritual pickups.</li>
<li><strong>Anand Bhawan & Allahabad Fort</strong> – Comfortable city sightseeing rentals.</li>
<li><strong>Lucknow (205 km) & Varanasi (125 km)</strong> – Transparent one-way & round-trip fares.</li>
</ul>`,
  },
  kanpur: {
    imageUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Kanpur Outstation & Corporate Cab Service</h2>
<p><strong>EAGLE CABS</strong> serves business travellers and families across Kanpur with punctual pickups, GST billing, and clean highway sedans and SUVs.</p>
<ul>
<li><strong>Kanpur to Lucknow (90 km)</strong> – Quick airport & office transfers.</li>
<li><strong>Kanpur to Delhi (495 km)</strong> – Safe expressway intercity cabs.</li>
</ul>`,
  },
  dehradun: {
    imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Dehradun Taxi Service — Mussoorie & Char Dham Hub</h2>
<p>Reliable Jolly Grant Airport transfers and experienced mountain chauffeurs for Uttarakhand tours with <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Dehradun to Mussoorie (35 km)</strong> – Scenic Kempty Falls & Mall Road cabs.</li>
<li><strong>Rishikesh (45 km) & Haridwar (55 km)</strong> – Quick, comfortable intercity rides.</li>
</ul>`,
  },
  haridwar: {
    imageUrl: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Haridwar Cab Service — Har Ki Pauri & Yatra Cabs</h2>
<p>Travel peacefully to Har Ki Pauri, Mansa Devi, Chandi Devi, and Char Dham routes in sanitized AC cabs with <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Haridwar to Rishikesh (25 km)</strong> – Quick 45-minute transfers.</li>
<li><strong>Haridwar to Delhi (220 km)</strong> – Fast Meerut Expressway return cabs.</li>
</ul>`,
  },
  rishikesh: {
    imageUrl: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Rishikesh Cab Service — Yoga Capital & Adventure Trips</h2>
<p>Explore Ram Jhula, Triveni Ghat, rafting camps, and Himalayan foothills comfortably with <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Dehradun Airport Drops (20–45 km)</strong> – Flight-tracked timely pickups.</li>
<li><strong>Mussoorie & Neelkanth Mahadev</strong> – Scenic day excursions with expert hill drivers.</li>
</ul>`,
  },
  shimla: {
    imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Shimla Cab Service — Queen of Hills Tours</h2>
<p>Enjoy crisp mountain air across Kufri, Mall Road, Jakhoo Temple, and Narkanda with hill-trained drivers from <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Shimla to Manali (250 km)</strong> – Breathtaking Kullu Valley scenic route.</li>
<li><strong>Shimla to Chandigarh (115 km)</strong> – Safe return transfers for flights & trains.</li>
</ul>`,
  },
  manali: {
    imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Manali Taxi Service — Solang Valley & Atal Tunnel</h2>
<p>Book private SUVs and Maharaja Tempo Travellers for Solang snow point, Atal Tunnel, Kullu, and Kasol with <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Solang Valley & Atal Tunnel</strong> – Full-day adventure sightseeing cabs.</li>
<li><strong>Manali to Chandigarh (310 km)</strong> – Reliable airport drop transfers.</li>
</ul>`,
  },
  amritsar: {
    imageUrl: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Amritsar Cab Service — Golden Temple & Wagah Border</h2>
<p>Clean AC cabs for Golden Temple darshan, Jallianwala Bagh, Wagah Border retreat ceremony, and Punjab-Himachal trips.</p>
<ul>
<li><strong>Amritsar to Chandigarh (230 km)</strong> – Smooth GT Road highway taxis.</li>
<li><strong>Dalhousie & Dharamshala</strong> – Comfortable mountain tour packages.</li>
</ul>`,
  },
  udaipur: {
    imageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Udaipur Cab Service — City of Lakes & Weddings</h2>
<p>Travel across Lake Pichola, City Palace, Sajjangarh, and Kumbhalgarh in luxury sedans, SUVs, and wedding Tempo Travellers.</p>
<ul>
<li><strong>Udaipur to Jodhpur (250 km)</strong> – Scenic drive via Ranakpur Jain Temple.</li>
<li><strong>Mount Abu & Chittorgarh</strong> – Fixed-price same-day sightseeing cabs.</li>
</ul>`,
  },
  jodhpur: {
    imageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Jodhpur Blue City Taxi & Desert Highway Transfers</h2>
<p>Explore Mehrangarh Fort, Umaid Bhawan Palace, and golden desert drives to Jaisalmer with <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Jodhpur to Jaisalmer (285 km)</strong> – Smooth desert highway transfers.</li>
<li><strong>Jodhpur to Udaipur (250 km)</strong> – Comfortable heritage circuit cabs.</li>
</ul>`,
  },
  mumbai: {
    imageUrl: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Mumbai Cab Service — Airport, Corporate & Expressway</h2>
<p>24x7 Mumbai Airport T1/T2 pickups, corporate retainers, and fast Mumbai–Pune Expressway rides with <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Mumbai to Pune (150 km)</strong> – 3-hour expressway cabs with fixed billing.</li>
<li><strong>Lonavala, Shirdi & Mahabaleshwar</strong> – Weekend family getaway taxis.</li>
</ul>`,
  },
  pune: {
    imageUrl: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Pune Taxi Service — Mumbai Airport & Hill Stations</h2>
<p>Reliable door-to-door cabs from Pune to Mumbai Airport, Mahabaleshwar, Lavasa, and Shirdi with zero surge pricing.</p>
<ul>
<li><strong>Pune to Mahabaleshwar (120 km)</strong> – Relaxed scenic weekend drives.</li>
<li><strong>Pune to Mumbai (150 km)</strong> – Punctual expressway airport drops.</li>
</ul>`,
  },
  bengaluru: {
    imageUrl: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80',
    blogContent: `<h2>Bengaluru Cab Service — Tech Park, Airport & Weekend Tours</h2>
<p>Punctual Kempegowda Airport transfers, corporate cab rentals, and highway getaways across South India with <strong>EAGLE CABS</strong>.</p>
<ul>
<li><strong>Bengaluru to Mysore (145 km)</strong> – Fast expressway family & heritage trips.</li>
<li><strong>Coorg, Ooty & Wayanad</strong> – Spacious SUV & Tempo Traveller holiday cabs.</li>
</ul>`,
  },
};

const run = async () => {
  await connectDB();
  let updated = 0;
  for (const [slug, data] of Object.entries(CITY_BLOGS)) {
    const res = await City.updateOne(
      { slug },
      { $set: { imageUrl: data.imageUrl, blogContent: data.blogContent } }
    );
    if (res.matchedCount > 0) updated += 1;
  }
  console.log(`DONE. Updated ${updated} cities with real images & SEO blogs.`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
