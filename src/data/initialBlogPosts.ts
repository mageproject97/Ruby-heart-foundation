import { BlogPost } from '../types/blog';
import { IMAGES } from '../assets/imageAssets';

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Restoring Smiles & Vital Health: Inside Our 3-Day Port Harcourt Community Clinic',
    excerpt:
      'Over 420 elderly mothers, fathers, and children received free diagnostic blood panels, hypertension therapy, and eye screenings during our weekend mobile clinic.',
    content: `When the sun broke over Trans-Amadi on Saturday morning, a gentle queue of grandmothers in bright wrappers and young mothers carrying sleeping infants had already begun to form outside our community outreach tent.

For many living in the outskirts of Port Harcourt, a single visit to a private hospital represents a choice between purchasing medicine or putting food on the family table for a week. Our mission was simple yet vital: to bridge that gap with unconditional care, professional medical expertise, and zero financial burden on the community.

Over three intensive days, our volunteer medical contingent—comprising 6 dedicated physicians, 12 volunteer nurses, 4 pharmacists, and dozens of logistics coordinators—conducted comprehensive health screenings. Every patient received blood pressure checks, blood glucose testing, malaria diagnostics, and individualized physician consultations.

"I have lived with severe headaches and blurred vision for nearly a year," shared Mama Florence, a 64-year-old grandmother. "The doctor sat with me, explained my condition with gentleness, and gave me my medications along with a reading pair of glasses. For the first time in months, my mind is at rest."

In addition to acute treatment, our team distributed 180 maternal hygiene kits, 320 bottles of pediatric multivitamins, and established a follow-up registry for patients requiring chronic disease management. 

Every smile and relieved sigh reminds us why Ruby's Heart Foundation exists: to be hands of mercy where hope is needed most.`,
    imageUrl: IMAGES.heroCare,
    imageCaption: 'Dr. Tariere Alagoa and community nursing volunteers consulting patients in Port Harcourt.',
    authorName: 'Dr. Tariere Alagoa',
    authorRole: 'Volunteer Medical Lead',
    category: 'Healthcare',
    publishedAt: 'October 3, 2026',
    readTimeMinutes: 4,
    likesCount: 38,
  },
  {
    id: 'post-2',
    title: 'Backpacks, Books, and Big Dreams: Equipping 350 Children for the New Academic Year',
    excerpt:
      'We visited three rural primary schools to distribute essential textbooks, backpacks, sturdy school sandals, and full tuition grants to prevent classroom dropouts.',
    content: `Education is the great equalizer, yet an empty pencil case or torn school uniform can cause a child to shy away from school out of embarrassment or hardship.

This academic quarter, our Education & Youth Outreach caravan arrived with boxes of brand-new sturdy school bags, customized exercise notebooks, geometric mathematical sets, and durable shoes. Working alongside local headteachers, our educational committee identified 350 orphans and vulnerable children across three riverine communities.

Beyond the physical supplies, Ruby's Heart Foundation cleared unpaid examination levies and annual tuition fees for 85 high-potential students whose families had faced acute economic distress this year.

"When you hand a young child a clean, fresh notebook and tell them that their dreams are valid, their entire posture transforms," remarked Mrs. Amina Danjuma, Head of Education Outreach. "These children are future engineers, teachers, doctors, and civic leaders. Supporting them today is the soundest investment we can ever make."

We extend our deepest gratitude to every donor whose steady monthly support made this educational caravan possible.`,
    imageUrl: IMAGES.programEdu,
    imageCaption: 'Eager students in Port Harcourt holding their new notebooks and school materials.',
    authorName: 'Mrs. Amina Danjuma',
    authorRole: 'Head of Education Initiatives',
    category: 'Education',
    publishedAt: 'September 28, 2026',
    readTimeMinutes: 3,
    likesCount: 52,
  },
  {
    id: 'post-3',
    title: 'Nutritional Solace: Delivering 250 Emergency Relief Hampers to Vulnerable Households',
    excerpt:
      'In response to rising food inflation, our field volunteers packed and delivered wholesome food bundles directly to homebound elders and single-parent homes.',
    content: `No family should have to go to bed wondering where the next meal will come from. In response to severe local food inflation and seasonal strains, the Ruby's Heart team mobilized our community relief convoy to deliver comprehensive food security bundles.

Each hamper was packed with dignified, high-nutrition staples: 25kg bags of local rice, nutrient-rich brown beans, clean vegetable oil, garri, dried proteins, and iodine-enriched salt. 

Rather than chaotic public distributions, our volunteer teams adopted a dignified door-to-door welfare check model. We visited elderly residents who are unable to walk long distances and delivered the supplies directly into their homes, spending time to sit, converse, and pray with them.

"This is not just food; this is peace of mind," said Pa Kenneth, a 71-year-old retired artisan. "You remembered that people like me exist."

Compassion is about seeing the unseen. We remain committed to keeping our community pantry active and responding swiftly wherever hunger threatens vulnerable families.`,
    imageUrl: IMAGES.programRelief,
    imageCaption: 'Volunteers preparing nutrient-rich food parcels at the Trans-Amadi distribution hub.',
    authorName: "Ruby's Heart Field Team",
    authorRole: 'Community Relief Operations',
    category: 'Community Relief',
    publishedAt: 'September 19, 2026',
    readTimeMinutes: 3,
    likesCount: 44,
  },
];
