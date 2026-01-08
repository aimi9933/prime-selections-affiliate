export interface Offer {
  id: string;
  slug: string;
  title: string;
  category: 'Dating' | 'Finance' | 'Health' | 'Fashion' | 'Software';
  shortDescription: string;
  rating: number; // 1-5
  image: string;
  ctaUrl: string;
  ctaText: string;
  badge?: string; // e.g., "Editor's Choice", "Best Value"
  features: string[];
  pros: string[];
  cons: string[];
  fullReview: string;
}

export const offers: Offer[] = [
  // --- DATING ---
  {
    id: 'dating-1',
    slug: 'elite-singles-review',
    title: 'EliteSingles',
    category: 'Dating',
    shortDescription: 'The premier dating site for educated professionals seeking long-term commitment. Over 80% of members hold a university degree, ensuring high-quality matches.',
    rating: 4.8,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=EliteSingles',
    ctaUrl: '#',
    ctaText: 'Find Your Match',
    badge: "Editor's Choice",
    features: ['Intelligent Matchmaking Algorithm', 'Manually Verified Profiles', 'Advanced Personality Test'],
    pros: ['High-quality user base with educated singles', 'Scientific approach to compatibility', 'Excellent fraud detection systems', 'Mobile app available for iOS and Android'],
    cons: ['Premium membership required for messaging', 'Lengthy signup process (20+ mins)', 'Smaller user base in rural areas'],
    fullReview: `
      <p class="lead">EliteSingles stands out in the crowded dating market by focusing on a specific niche: educated professionals looking for serious relationships. If you are tired of casual hookup apps and want to meet someone who shares your intellectual curiosity and ambition, this is the platform for you.</p>

      <h3>How It Works</h3>
      <p>The EliteSingles experience begins with a comprehensive personality test based on the "Five Factor Model" of personality traits. This in-depth questionnaire analyzes your openness, conscientiousness, extraversion, agreeableness, and neuroticism. While it takes about 20 minutes to complete, the results are crucial for the site's matchmaking algorithm.</p>
      
      <p>Instead of browsing through thousands of profiles, EliteSingles delivers 3-7 highly compatible matches to you daily. This "quality over quantity" approach saves you time and ensures you're connecting with people who truly align with your lifestyle and values.</p>

      <h3>User Base Quality</h3>
      <p>The statistic that sets EliteSingles apart is that over 80% of its members hold a Bachelor's, Master's, or Doctorate degree. The majority of users are aged 30-55, making it an ideal choice for career-focused individuals who are ready to settle down.</p>

      <h3>Cost and Value</h3>
      <p>EliteSingles operates on a freemium model. You can sign up, take the personality test, and see your matches for free. However, to view photos and send unlimited messages, you'll need a premium subscription. While the price point is higher than some competitors, it acts as a gatekeeper, ensuring that members are financially stable and serious about finding a partner.</p>
    `
  },
  {
    id: 'dating-2',
    slug: 'zoosk-review',
    title: 'Zoosk',
    category: 'Dating',
    shortDescription: 'A fun, easy-to-use dating platform with over 40 million members worldwide. Zoosk uses behavioral matchmaking to learn your preferences as you click.',
    rating: 4.5,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Zoosk',
    ctaUrl: '#',
    ctaText: 'Join Free',
    badge: "Best Value",
    features: ['Behavioral Matchmaking™', 'Photo Verification', 'Carousel Feature', 'SmartPick Introductions'],
    pros: ['Huge global user base of 40M+ members', 'Easy sign-up with social media', 'Fun, gamified interface', 'Great for both casual and serious dating'],
    cons: ['Many notifications can be overwhelming', 'Chat requires a subscription', 'No in-depth personality test'],
    fullReview: `
      <p class="lead">Zoosk takes a different approach to online dating. Instead of long questionnaires, it uses "Behavioral Matchmaking" technology to learn from your actions. The more you use the site—clicking, messaging, and liking—the better it understands your type.</p>

      <h3>The Experience</h3>
      <p>Zoosk feels lively and active. The "Carousel" feature allows you to quickly swipe through profiles, similar to Tinder, while the "Online Now" feature helps you find people ready to chat immediately. It's designed for people who want to jump right in without the hurdle of a 100-question survey.</p>

      <h3>Safety and Security</h3>
      <p>One of Zoosk's best features is its Photo Verification system. Users can verify their photos by submitting a video selfie, which is reviewed by moderators. Verified users get a green checkmark, giving you confidence that the person you're talking to looks like their pictures.</p>

      <h3>Who is it for?</h3>
      <p>Zoosk is a "generalist" dating site. It's excellent for people who are open to various possibilities—from casual dating to serious relationships. Its massive user base means you'll find people from all walks of life, making it a great starting point for anyone new to online dating.</p>
    `
  },
  {
    id: 'dating-3',
    slug: 'eharmony-review',
    title: 'eHarmony',
    category: 'Dating',
    shortDescription: 'The pioneer of scientific matchmaking. Known for creating more marriages than any other dating site, eHarmony is the gold standard for finding love.',
    rating: 4.9,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=eHarmony',
    ctaUrl: '#',
    ctaText: 'Find Real Love',
    badge: "Best for Marriage",
    features: ['32-Dimension Compatibility Model', 'Video Dates', 'Guided Communication'],
    pros: ['Highest success rate for marriages', 'Deep compatibility analysis', 'Video dating feature is safe and convenient', 'Very serious user base'],
    cons: ['One of the more expensive options', 'Profile setup is time-consuming', 'Not for casual dating'],
    fullReview: `
      <p class="lead">If you are looking for "The One," eHarmony is arguably your best bet. With over 20 years of experience and a reputation for creating long-lasting marriages, this platform is strictly for those seeking serious, committed relationships.</p>

      <h3>The Compatibility Matching System</h3>
      <p>eHarmony's claim to fame is its 32-Dimension Compatibility Matching System. It evaluates you on core traits like emotional temperament, social style, cognitive mode, and physicality. This isn't just about hobbies; it's about deep-seated values and personality dynamics.</p>

      <h3>Communication Tools</h3>
      <p>Breaking the ice can be hard. eHarmony offers "Guided Communication" to help you start conversations without the awkwardness. You can send pre-written questions or "Icebreakers" before moving to open messaging. They also offer a secure Video Date feature, allowing you to meet face-to-face virtually before meeting in person.</p>

      <h3>The Verdict</h3>
      <p>eHarmony requires an investment of both time and money, but the return on investment—a potential lifetime partner—is unmatched. It filters out the noise of casual daters, leaving you with a pool of candidates who are just as serious about finding love as you are.</p>
    `
  },

  // --- FINANCE ---
  {
    id: 'finance-1',
    slug: 'chime-banking-review',
    title: 'Chime',
    category: 'Finance',
    shortDescription: 'Chime is a financial technology company, not a bank. It offers fee-free banking with no minimum balance, early direct deposit, and automatic savings.',
    rating: 4.9,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Chime',
    ctaUrl: '#',
    ctaText: 'Open Account',
    badge: "Top Rated",
    features: ['Get Paid Up to 2 Days Early', 'No Monthly Fees', 'Fee-Free Overdraft up to $200', 'Automatic Savings Features'],
    pros: ['Completely fee-free basic banking', 'User-friendly and modern mobile app', 'SpotMe® feature prevents overdraft fees', 'Large ATM network (60,000+ locations)'],
    cons: ['No physical bank branches', 'Cash deposits can incur fees at retailers', 'Mobile check deposit limits'],
    fullReview: `
      <p class="lead">Chime has disrupted the traditional banking industry by removing the most annoying part of banking: hidden fees. With no monthly maintenance fees, no minimum balance requirements, and no foreign transaction fees, it's a breath of fresh air for consumers.</p>

      <h3>Key Features</h3>
      <ul>
        <li><strong>Get Paid Early:</strong> One of Chime's most popular features is the ability to receive your direct deposit up to two days earlier than traditional banks.</li>
        <li><strong>SpotMe®:</strong> Chime will spot you up to $200 on debit card purchases with no overdraft fees. It's a safety net that replaces the predatory overdraft fees charged by big banks.</li>
        <li><strong>Credit Builder:</strong> Chime offers a secured credit card that helps you build credit safely with your own money, with no annual fee and no interest.</li>
      </ul>

      <h3>Mobile Experience</h3>
      <p>The Chime app is sleek, intuitive, and rated 4.8 stars on the App Store. It allows you to block your card instantly if lost, send money to friends, and track your spending with real-time alerts.</p>

      <h3>Is Chime Safe?</h3>
      <p>Yes. While Chime is a fintech company, its banking services are provided by The Bancorp Bank or Stride Bank, N.A., Members FDIC. This means your deposits are insured up to $250,000.</p>
    `
  },
  {
    id: 'finance-2',
    slug: 'sofi-invest-review',
    title: 'SoFi Invest',
    category: 'Finance',
    shortDescription: 'SoFi Invest is an all-in-one platform for active and automated investing. It offers commission-free stocks, ETFs, and crypto, plus access to financial planners.',
    rating: 4.7,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=SoFi',
    ctaUrl: '#',
    ctaText: 'Start Investing',
    features: ['Commission-Free Trading', 'Automated Robo-Advising', 'Access to Certified Financial Planners', 'Fractional Shares'],
    pros: ['Great for beginners and hands-off investors', 'Free access to financial advisors', 'Member benefits like loan discounts and career coaching', 'User-friendly interface'],
    cons: ['Limited research tools for advanced traders', 'No tax-loss harvesting for automated accounts', 'Crypto selection is limited'],
    fullReview: `
      <p class="lead">SoFi (Social Finance) began as a student loan refinancing company but has evolved into a financial super-app. SoFi Invest sits at the core of this ecosystem, offering a simplified way to build wealth.</p>

      <h3>Active vs. Automated</h3>
      <p>SoFi Invest gives you two choices:
      <br><strong>Active Investing:</strong> You pick the stocks and ETFs. Trades are commission-free, and you can buy "Stock Bits" (fractional shares) of companies like Amazon or Google for as little as $5.
      <br><strong>Automated Investing:</strong> You set your goals and risk tolerance, and SoFi builds a diversified portfolio for you. Unlike many competitors, SoFi charges no management fee for this service.</p>

      <h3>The "Member" Advantage</h3>
      <p>What truly sets SoFi apart is the community aspect. Members get free access to Certified Financial Planners (CFPs) to discuss goals, budgeting, and strategy. They also host exclusive events and offer career counseling services.</p>

      <h3>Conclusion</h3>
      <p>If you want a simple, low-cost place to start investing, or if you want to consolidate your banking, borrowing, and investing in one app, SoFi is an excellent choice.</p>
    `
  },
  {
    id: 'finance-3',
    slug: 'empower-personal-capital-review',
    title: 'Empower (Personal Capital)',
    category: 'Finance',
    shortDescription: 'The best free tool for tracking your net worth and analyzing your investment fees. Empower combines advanced technology with human financial advice.',
    rating: 4.8,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Empower',
    ctaUrl: '#',
    ctaText: 'Track Wealth Free',
    badge: "Best Wealth Tool",
    features: ['Net Worth Tracker', 'Investment Fee Analyzer', 'Retirement Planner', 'Budgeting Tools'],
    pros: ['Best-in-class free financial dashboard', 'Uncovers hidden fees in your 401k', 'Excellent retirement planning calculator', 'Secure bank-level encryption'],
    cons: ['Sales calls for their wealth management service', 'Budgeting tools are less detailed than dedicated apps like YNAB'],
    fullReview: `
      <p class="lead">Empower (formerly Personal Capital) is widely considered the gold standard for free personal finance dashboards. It aggregates all your financial accounts—bank accounts, credit cards, 401k, IRAs, and loans—into one 360-degree view of your financial life.</p>

      <h3>The Dashboard</h3>
      <p>The free dashboard is stunning. It visualizes your asset allocation, cash flow, and net worth history. But the real power lies in the analytics tools:</p>
      <ul>
        <li><strong>Fee Analyzer:</strong> It scans your mutual funds and retirement accounts to show you exactly how much you're paying in fees. You might be shocked to see how 1% in fees can eat up years of retirement savings.</li>
        <li><strong>Retirement Planner:</strong> This tool runs thousands of Monte Carlo simulations to predict the likelihood of your portfolio lasting through retirement, allowing you to adjust variables like spending and saving rates.</li>
      </ul>

      <h3>Wealth Management</h3>
      <p>While the tools are free, Empower makes money by offering premium wealth management services for clients with over $100k in assets. You may receive calls offering a portfolio review, but there is no obligation to sign up.</p>
    `
  },

  // --- HEALTH ---
  {
    id: 'health-1',
    slug: 'athletic-greens-review',
    title: 'AG1 by Athletic Greens',
    category: 'Health',
    shortDescription: 'The ultimate daily foundational nutrition. One scoop contains 75 vitamins, minerals, whole-food sourced ingredients, probiotics, and adaptogens.',
    rating: 4.6,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=AG1',
    ctaUrl: '#',
    ctaText: 'Unlock Offer',
    badge: "Trending",
    features: ['75 High-Quality Ingredients', 'NSF Certified for Sport', 'Probiotics & Digestive Enzymes', 'Adaptogens for Stress Support'],
    pros: ['Replaces multiple supplements (multivitamin, greens, probiotics)', 'Tastes surprisingly good (hints of vanilla and pineapple)', 'Third-party tested for purity', 'Supports energy, immunity, and gut health'],
    cons: ['Premium price point (~$3/day)', 'Only one flavor available', 'Requires a subscription for the best price'],
    fullReview: `
      <p class="lead">AG1 is everywhere these days, endorsed by health experts like Dr. Andrew Huberman and Tim Ferriss. But is it just hype? Our review finds that it is one of the most comprehensive nutritional insurance policies you can buy.</p>

      <h3>What's Inside?</h3>
      <p>Calling AG1 a "greens powder" is an understatement. It's a 5-in-1 supplement designed to support:</p>
      <ul>
        <li><strong>Energy:</strong> B-complex vitamins and magnesium.</li>
        <li><strong>Immunity:</strong> Vitamin C, Zinc, and functional mushrooms.</li>
        <li><strong>Gut Health:</strong> Prebiotics, probiotics, and digestive enzymes.</li>
        <li><strong>Hormonal Support:</strong> Adaptogens like Ashwagandha and Rhodiola.</li>
        <li><strong>Recovery:</strong> Superfoods and antioxidants.</li>
      </ul>

      <h3>Taste and Mixability</h3>
      <p>Historically, greens powders taste like grass clippings. AG1 has solved this. It has a mild, naturally sweet flavor with notes of pineapple and vanilla. It mixes easily in cold water without clumping, making it easy to stick to as a daily habit.</p>

      <h3>Is it Worth the Cost?</h3>
      <p>At roughly $79-$99 per month, it's not cheap. However, if you were to buy high-quality multivitamins, probiotics, prebiotics, and greens separately, you would likely spend significantly more. For those prioritizing convenience and quality, AG1 is a solid investment in long-term health.</p>
    `
  },
  {
    id: 'health-2',
    slug: 'noom-review',
    title: 'Noom',
    category: 'Health',
    shortDescription: 'Stop dieting and start living. Noom uses psychology and behavioral science to help you change your relationship with food for good.',
    rating: 4.5,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Noom',
    ctaUrl: '#',
    ctaText: 'Take Free Quiz',
    badge: "Best for Weight Loss",
    features: ['Psychology-Based Approach', 'Personal Coaching', 'Color-Coded Food System', 'Daily Lessons'],
    pros: ['Focuses on long-term behavioral change, not just calorie counting', 'Educational articles are engaging and easy to read', 'No foods are strictly "off-limits"', 'Supportive coaching accountability'],
    cons: ['Food logging can be tedious', 'Requires a smartphone and daily commitment', 'Subscription can be pricey'],
    fullReview: `
      <p class="lead">Noom isn't a diet; it's a psychology course. It recognizes that most people know <em>what</em> to eat, but struggle with <em>why</em> they eat. By addressing emotional eating, stress, and habits, Noom aims for sustainable weight loss.</p>

      <h3>The Color System</h3>
      <p>Noom simplifies nutrition by categorizing foods into three colors based on caloric density:</p>
      <ul>
        <li><strong>Green:</strong> Fruits, veggies, whole grains (Eat freely).</li>
        <li><strong>Yellow:</strong> Lean meats, legumes, low-fat dairy (Eat in moderation).</li>
        <li><strong>Orange:</strong> Red meats, processed foods, desserts (Eat sparingly).</li>
      </ul>
      <p>This system teaches you volume eating—how to feel full with fewer calories—without banning your favorite treats entirely.</p>

      <h3>The Psychology</h3>
      <p>Every day, you get 5-10 minutes of reading material. These mini-lessons teach you about cognitive behavioral therapy (CBT) concepts like "all-or-nothing thinking" and "social triggers." This mental training is what makes Noom effective for preventing the dreaded "yo-yo" effect of weight loss.</p>
    `
  },

  // --- SOFTWARE ---
  {
    id: 'software-1',
    slug: 'nordvpn-review',
    title: 'NordVPN',
    category: 'Software',
    shortDescription: 'The market leader in VPN services. NordVPN combines military-grade encryption with blazing fast speeds to protect your digital life.',
    rating: 4.9,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=NordVPN',
    ctaUrl: '#',
    ctaText: 'Get 68% Off',
    badge: "Best Security",
    features: ['5000+ Servers in 60 Countries', 'Threat Protection Feature', 'Strict No-Logs Policy', 'Double VPN'],
    pros: ['Consistently the fastest VPN in speed tests (NordLynx protocol)', 'Excellent for unblocking streaming (Netflix, BBC iPlayer)', 'Independently audited no-logs policy', 'User-friendly map interface'],
    cons: ['Renewal prices are higher than introductory rates', 'No dedicated router app (requires manual config)', 'Linux client is command-line only'],
    fullReview: `
      <p class="lead">In an age of data breaches and surveillance, a VPN is essential. NordVPN strikes the perfect balance between hardcore security and user-friendly design, making it our top recommendation for most users.</p>

      <h3>Performance and Speed</h3>
      <p>Using their proprietary NordLynx protocol (built on WireGuard), NordVPN minimizes the speed loss typically associated with VPNs. In our tests, we could stream 4K video without buffering while connected to servers across the ocean.</p>

      <h3>Security Features</h3>
      <p>NordVPN goes beyond simple encryption. Its "Threat Protection" feature blocks ads, trackers, and malware-infected files even when you're not connected to a VPN server. For journalists and activists, the "Double VPN" and "Onion Over VPN" servers provide an extra layer of anonymity.</p>

      <h3>Streaming and Unblocking</h3>
      <p>If you want to watch content from other regions, NordVPN is a powerhouse. It reliably unlocks libraries on Netflix, Hulu, Disney+, and BBC iPlayer, which many other VPNs struggle to do.</p>
    `
  },
  {
    id: 'software-2',
    slug: 'expressvpn-review',
    title: 'ExpressVPN',
    category: 'Software',
    shortDescription: 'The premium choice for privacy enthusiasts. ExpressVPN offers a polished experience with servers in 94 countries and trusted server technology.',
    rating: 4.8,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=ExpressVPN',
    ctaUrl: '#',
    ctaText: 'Get 3 Months Free',
    badge: "Easiest to Use",
    features: ['Servers in 94 Countries', 'Lightway Protocol', 'TrustedServer Technology (RAM-only)', '24/7 Live Support'],
    pros: ['Extremely simple "one-click" interface', 'TrustedServer technology ensures data is wiped on reboot', 'Wide range of device support (including router app)', 'Consistent high speeds'],
    cons: ['More expensive than competitors like NordVPN', 'Only allows 5 simultaneous connections', 'No ad-blocker included'],
    fullReview: `
      <p class="lead">ExpressVPN is often called the "Apple of VPNs"—it just works. While it carries a premium price tag, it delivers a seamless, polished experience that requires zero technical knowledge to use.</p>

      <h3>Privacy First</h3>
      <p>ExpressVPN's standout feature is its TrustedServer technology. Their servers run entirely on RAM (volatile memory), meaning that all data is wiped every time the server is rebooted. This makes it physically impossible for them to store logs of your activity, a claim that has been verified in high-profile legal cases and independent audits.</p>

      <h3>Global Access</h3>
      <p>With servers in 94 countries, ExpressVPN has one of the largest geographical footprints. This is ideal for travelers or expats who need to access local banking or news sites from back home.</p>

      <h3>The Verdict</h3>
      <p>If you don't mind paying a little extra for the best user experience and proven privacy claims, ExpressVPN is the gold standard.</p>
    `
  },

  // --- FASHION ---
  {
    id: 'fashion-1',
    slug: 'stitch-fix-review',
    title: 'Stitch Fix',
    category: 'Fashion',
    shortDescription: 'Personal styling for everyone. Stitch Fix sends you clothing hand-selected by a stylist based on your size, style, and budget.',
    rating: 4.4,
    image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=StitchFix',
    ctaUrl: '#',
    ctaText: 'Get Your Fix',
    badge: "Most Popular",
    features: ['Personal Stylist', 'Try Before You Buy', 'Free Shipping & Returns', 'No Subscription Required'],
    pros: ['Convenient way to discover new brands and styles', 'Only pay for what you keep', 'Styling fee is credited towards purchase', 'Available for Men, Women, and Kids'],
    cons: ['Styling fee ($20) is lost if you keep nothing', 'Prices can be higher than discount retail', 'Algorithm takes time to learn your style'],
    fullReview: `
      <p class="lead">Shopping for clothes can be time-consuming and frustrating. Stitch Fix aims to solve this by combining data science with human stylists to deliver a "Fix" of 5 items directly to your door.</p>

      <h3>How It Works</h3>
      <p>You start by taking a detailed style quiz, rating outfits, and setting your price range. A stylist then selects 5 items (clothing, shoes, or accessories) for you. You pay a $20 styling fee, which is applied as a credit if you keep any item.</p>

      <h3>The Experience</h3>
      <p>The magic of Stitch Fix is the "try-on" experience in your own home. You can mix and match the new items with your existing wardrobe. You have 3 days to decide what to keep. Send back the rest in a prepaid bag. If you keep all 5 items, you get a 25% discount on the entire order.</p>

      <h3>Who is it for?</h3>
      <p>Stitch Fix is perfect for busy professionals, parents, or anyone who feels stuck in a style rut. It pushes you slightly out of your comfort zone while respecting your fit and budget preferences.</p>
    `
  }
];

export const categories = Array.from(new Set(offers.map(o => o.category)));
