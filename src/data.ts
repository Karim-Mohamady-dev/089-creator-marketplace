export type Category = 'tech' | 'beauty' | 'food' | 'travel' | 'fitness' | 'gaming'

export interface Creator {
  id: string
  name: string
  handle: string
  category: Category
  followers: number
  engagement: number
  rate: number
  platforms: string[]
  topics: string[]
  bioEn: string
  bioAr: string
  workEn: string[]
  workAr: string[]
  color: string
}

export const creators: Creator[] = [
  { id: 'c1', name: 'Layla Haddad', handle: '@layla.cooks', category: 'food', followers: 184200, engagement: 4.7, rate: 320, platforms: ['Instagram', 'TikTok'], topics: ['Recipes', 'Home cooking', 'Kitchen tools'], bioEn: 'Home cook sharing weeknight recipes and honest kitchen tool reviews.', bioAr: 'طاهية منزلية تشارك وصفات سريعة ومراجعات صادقة لأدوات المطبخ.', workEn: ['One pan chicken tray bake', 'Pantry staples, five ways', 'A week of 20 minute dinners'], workAr: ['صينية دجاج في صينية واحدة', 'مكونات المخزن بخمس طرق', 'أسبوع من عشاء 20 دقيقة'], color: '#b45309' },
  { id: 'c2', name: 'Omar Nasser', handle: '@omar.builds', category: 'tech', followers: 96200, engagement: 3.9, rate: 450, platforms: ['YouTube', 'X'], topics: ['Gadgets', 'Home office', 'Apps'], bioEn: 'Tech reviewer focused on practical gadgets and home office setups.', bioAr: 'مراجع تقني يركز على الأجهزة العملية وتجهيزات مكتب المنزل.', workEn: ['Desk setup for small rooms', 'Budget earbuds, tested', 'My daily apps in 2026'], workAr: ['تجهيز مكتب للغرف الصغيرة', 'سماعات اقتصادية بعد الاختبار', 'تطبيقاتي اليومية في 2026'], color: '#1d4ed8' },
  { id: 'c3', name: 'Sara Mansour', handle: '@sara.glows', category: 'beauty', followers: 241500, engagement: 5.2, rate: 380, platforms: ['Instagram', 'TikTok', 'YouTube'], topics: ['Skincare', 'Makeup', 'Hair care'], bioEn: 'Skincare educator breaking down ingredients without the hype.', bioAr: 'خبيرة عناية بالبشرة تشرح المكونات ببساطة وبدون مبالغة.', workEn: ['Sunscreen for every skin type', 'My honest routine, morning', 'Ingredients worth your money'], workAr: ['واقي شمس لكل أنواع البشرة', 'روتيني الصباحي بصراحة', 'مكونات تستحق أموالك'], color: '#be185d' },
  { id: 'c4', name: 'Karim Adel', handle: '@karim.trails', category: 'travel', followers: 128700, engagement: 4.1, rate: 510, platforms: ['Instagram', 'YouTube'], topics: ['City guides', 'Budget travel', 'Food markets'], bioEn: 'Slow travel storyteller covering city walks, markets and local food.', bioAr: 'راوي سفر بطيء يغطي جولات المدن والأسواق والطعام المحلي.', workEn: ['Three days in Lisbon on a budget', 'Night markets worth the walk', 'Packing light for a week'], workAr: ['ثلاثة أيام في لشبونة بميزانية محدودة', 'أسواق ليلية تستحق المشي', 'حقيبة خفيفة لأسبوع'], color: '#0f766e' },
  { id: 'c5', name: 'Nour El Din', handle: '@nour.moves', category: 'fitness', followers: 87400, engagement: 6.1, rate: 260, platforms: ['TikTok', 'Instagram'], topics: ['Home workouts', 'Stretching', 'Beginner plans'], bioEn: 'Certified coach making strength training approachable for beginners.', bioAr: 'مدرب معتمد يجعل تدريب القوة سهلاً للمبتدئين.', workEn: ['Strength basics in 15 minutes', 'Stretching after desk work', 'A four week beginner plan'], workAr: ['أساسيات القوة في 15 دقيقة', 'تمدد بعد العمل المكتبي', 'خطة مبتدئين لأربعة أسابيع'], color: '#15803d' },
  { id: 'c6', name: 'Youssef Hany', handle: '@youssef.plays', category: 'gaming', followers: 312800, engagement: 3.4, rate: 640, platforms: ['Twitch', 'YouTube'], topics: ['Indie games', 'Reviews', 'Livestreams'], bioEn: 'Indie game streamer with a sharp eye for small studios and new releases.', bioAr: 'لاعب بث يركز على الألعاب المستقلة والاستوديوهات الصغيرة والإصدارات الجديدة.', workEn: ['Five indie gems this month', 'Honest review: a cozy builder', 'Live playthrough, part 3'], workAr: ['خمس جواهر مستقلة هذا الشهر', 'مراجعة صادقة: لعبة بناء هادئة', 'بث مباشر للعب، الجزء 3'], color: '#6d28d9' },
  { id: 'c7', name: 'Maya Khoury', handle: '@maya.frames', category: 'travel', followers: 65900, engagement: 4.9, rate: 290, platforms: ['Instagram'], topics: ['Photography', 'Desert trips', 'Guides'], bioEn: 'Photographer documenting desert landscapes and quiet mountain towns.', bioAr: 'مصورة توثق المناظر الصحراوية والبلدات الجبلية الهادئة.', workEn: ['Desert light at golden hour', 'A quiet mountain weekend', 'My packing list for shoots'], workAr: ['ضوء الصحراء في الساعة الذهبية', 'عطلة هادئة في الجبال', 'قائمة معدات التصوير'], color: '#9a3412' },
  { id: 'c8', name: 'Hana Salem', handle: '@hana.makes', category: 'beauty', followers: 143300, engagement: 4.4, rate: 340, platforms: ['TikTok', 'Instagram'], topics: ['Hair care', 'Tutorials', 'Products'], bioEn: 'Hair care creator sharing simple routines and honest product tests.', bioAr: 'صانعة محتوى للعناية بالشعر تشارك روتيناً بسيطاً واختبارات صادقة للمنتجات.', workEn: ['Curly hair, day one routine', 'Heat free styles for work', 'Three products I repurchased'], workAr: ['روتين الشعر المجعد في اليوم الأول', 'تسريحات بدون حرارة للعمل', 'ثلاثة منتجات أعدت شراءها'], color: '#a21caf' },
]

export function formatFollowers(n: number, lang: string): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}${lang === 'ar' ? ' ألف' : 'k'}`
  return String(n)
}
