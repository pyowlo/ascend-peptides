
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: 'introduction-to-peptides',
    title: 'An Introduction to Peptide Therapy',
    date: '2024-07-28',
    excerpt: 'Peptides are short chains of amino acids that act as signaling molecules in the body. Learn the basics of what they are and how they work.',
    image: 'blog-intro-peptides',
    content: `
      <p class="lead">Peptides are the building blocks of proteins, but they are more than just structural components. These short chains of amino acids, linked by peptide bonds, play a crucial role as signaling molecules in a vast array of biological processes. Think of them as tiny messengers that tell your cells what to do.</p>
      <h3 class="font-bold text-xl my-4">How Do They Work?</h3>
      <p>When introduced into the body, specific peptides can bind to receptors on the surface of cells, triggering intracellular responses. This can lead to a wide range of effects, such as stimulating hormone production, reducing inflammation, promoting tissue repair, and enhancing immune function. Because they are highly specific, they can target particular pathways with minimal side effects.</p>
      <h3 class="font-bold text-xl my-4">Types of Peptides</h3>
      <p>There are thousands of different peptides, each with a unique function. Some are well-known, like insulin, which regulates blood sugar. Others are gaining prominence in therapeutic contexts for benefits related to:</p>
      <ul class="list-disc list-inside my-4 space-y-2">
        <li>Anti-aging and skin health</li>
        <li>Muscle growth and fat loss</li>
        <li>Enhanced recovery and healing</li>
        <li>Cognitive function and mood</li>
        <li>Immune system modulation</li>
      </ul>
      <p>At Ascend Peptides, we focus on providing thoroughly researched, high-purity peptides to support your health and wellness goals. Explore our blog to learn more about specific peptides and their potential benefits.</p>
    `,
  },
  {
    slug: 'peptides-for-anti-aging',
    title: 'The Role of Peptides in Anti-Aging',
    date: '2024-07-25',
    excerpt: 'Could peptides be the key to turning back the clock? Discover how certain peptides can promote collagen production, reduce wrinkles, and improve skin elasticity.',
    image: 'blog-anti-aging',
    content: `
      <p class="lead">The quest for eternal youth is as old as time, and while we haven't found a true fountain of youth, peptide therapy offers a promising frontier in the science of anti-aging. As we age, our body's natural production of certain proteins, like collagen and elastin, declines. This leads to common signs of aging like wrinkles, fine lines, and sagging skin.</p>
      <h3 class="font-bold text-xl my-4">Collagen-Boosting Peptides</h3>
      <p>Certain peptides, known as "signal peptides," can send messages to your skin cells to produce more collagen. By replenishing collagen levels, these peptides can help to improve skin firmness, reduce the appearance of wrinkles, and restore a more youthful complexion. Examples include GHK-Cu, which has been shown to have potent skin-remodeling effects.</p>
      <h3 class="font-bold text-xl my-4">Beyond the Skin</h3>
      <p>The anti-aging benefits of peptides are not just skin deep. Other peptides can help to:</p>
      <ul class="list-disc list-inside my-4 space-y-2">
        <li>Improve cellular repair mechanisms</li>
        <li>Reduce systemic inflammation, a key driver of aging</li>
        <li>Support telomere length, which is associated with longevity</li>
        <li>Enhance growth hormone secretion, which declines with age</li>
      </ul>
      <p>By addressing aging at a cellular level, peptides offer a holistic approach to promoting vitality and longevity. Consult with a healthcare professional to see if peptide therapy is right for you.</p>
    `,
  },
  {
    slug: 'peptides-for-muscle-growth',
    title: 'Maximizing Gains: Peptides for Muscle Growth and Recovery',
    date: '2024-07-22',
    excerpt: 'Athletes and fitness enthusiasts are turning to peptides to gain a competitive edge. Learn about peptides that can accelerate muscle growth, reduce body fat, and speed up recovery.',
    image: 'blog-muscle-growth',
    content: `
      <p class="lead">For anyone serious about fitness, progress can sometimes feel slow. Plateaus in muscle growth and long recovery times can be frustrating. Peptide therapy is emerging as a powerful tool for athletes looking to optimize their performance and physique safely and effectively.</p>
      <h3 class="font-bold text-xl my-4">Growth Hormone Secretagogues</h3>
      <p>One of the most popular classes of peptides for fitness are Growth Hormone Secretagogues (GHS). These peptides, such as Ipamorelin and CJC-1295, stimulate the pituitary gland to release more of your body's own growth hormone (GH). Increased GH levels can lead to:</p>
      <ul class="list-disc list-inside my-4 space-y-2">
        <li>Increased lean muscle mass</li>
        <li>Decreased body fat</li>
        <li>Improved sleep quality, which is crucial for recovery</li>
        <li>Faster healing of injuries</li>
      </ul>
      <p>Unlike anabolic steroids, these peptides work by enhancing your body's natural processes, often with a more favorable safety profile.</p>
      <h3 class="font-bold text-xl my-4">Peptides for Healing</h3>
      <p>Intense training can lead to injuries. Peptides like BPC-157 have gained a reputation for their remarkable healing properties. It is a peptide that has been shown in studies to accelerate the healing of tendons, ligaments, muscles, and even bones. This can mean less downtime and a quicker return to peak performance.</p>
      <p>Whether you're looking to build muscle, lose fat, or recover faster, there may be a peptide that can help you achieve your goals. As with any supplement, it's important to use them responsibly and under the guidance of a knowledgeable professional.</p>
    `,
  },
];

export function getBlogPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
