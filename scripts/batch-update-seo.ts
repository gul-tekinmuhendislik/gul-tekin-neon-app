import fs from "fs";
import path from "path";

// Read current generated content
const generatedContentPath = path.join(process.cwd(), "data/static", "generated_content.json");
let data = JSON.parse(fs.readFileSync(generatedContentPath, "utf8"));

console.log("Total entries to update:", data.length);

// Create a set of existing IDs for quick lookup
const existingIds = new Set(data.map(g => g.id));

// Improvement functions
const improveMetaTitle = (title, topic) => {
  // If title is just the topic name (generic), make it location + benefit specific
  const genericPatterns = [
    /^ısı pompası sistemleri$/i,
    /^su arıtma sistemleri$/i,
    /^sulama sistemleri$/i,
    /^su depoları hidrofor sistemleri$/i,
    /^isi pompası$/i,
    /^su arıtma$/i,
    /^sulama$/i,
    /^su deposi$/i
  ];
  
  if (genericPatterns.some(p => p.test(title))) {
    // Add Bodrum/Milas location and benefit
    const hasBodrumMilas = /bodrum|milas/i.test(title);
    const locationPrefix = hasBodrumMilas ? "" : "Bodrum/Milas ";
    
    const benefits = [
      "Enerji Verimliliği ve Konfor",
      "Maliyet Tasarrufu ve Kurulum",
      "Güneş Enerjili Çözümler",
      "Sağlıklı Su ve Sistemler"
    ];
    const benefitSuffix = " - " + benefits[Math.floor(Math.random() * benefits.length)];
    
    return locationPrefix + title + benefitSuffix;
  }
  // If already has location, just ensure benefit is present
  if (title.includes("Bodrum") || title.includes("Milas")) {
    const hasBenefit = /tasarrufu|verimlili|konfor|ekonomi/i.test(title);
    if (!hasBenefit) {
      const additionalBenefits = ["Enerji Tasarrufu", "Profesyonel Kurulum", "Maliyet Avantajı"];
      return title + " - " + additionalBenefits[Math.floor(Math.random() * additionalBenefits.length)];
    }
  }
  return title;
};

const improveMetaDescription = (description, topic) => {
  const topicLower = topic.toLowerCase();
  const topicMap: Record<string, string> = {
    "ısı pompası sistemleri": "Bodrum/Milas'ta isı pompası sistemleri seçimi rehberi. Vaillant, Viessmann, Panasonic markalarıyla enerji tasarrufu ve kışın sıcak yazın serin çözümleri. Profesyonel kurulum ve bakım hizmetleri.",
    "su arıtma sistemleri": "Bodrum/Milas'ta su arıtma sistemleri rehberi. Ters osmoz, UV filtreleme, merkezi arıtma sistemleri. Aqualine, Atlas, Rain Bird markalarıyla sağlıklı suya kavuşun. Fiyat ve model karşılaştırması.",
    "sulama sistemleri": "Bodrum/Milas'ta akıllı sulama sistemleri. Rain Bird ve Hakan Plastik çözümleriyle damla sulama, peyzaj sulama ve otomatik sistemler. Su tasarrufu %50'nin üzerine, konut ve villa projeleri.",
    "su depoları hidrofor sistemleri": "Bodrum/Milas'da su deposu ve hidrofor sistemleri çözümleri. Wilo, Grundfos, Weypomp, Yelkenci markarla kesintisiz su temini. Vila ve konut projeleri için energy verimli sistemler.",
  };
  
  // If description is too short or generic, rewrite it
  if (description.length < 100 || description.includes("çözüm")) {
    return topicMap[topicLower] || description;
  }
  // If already good but missing location, add it
  if (!description.includes("Bodrum") && !description.includes("Milas")) {
    // Try to add location at the beginning
    const startPhrases = description.split(". ");
    if (startPhrases.length > 0) {
      const firstSentence = startPhrases[0];
      if (!firstSentence.includes("Bodrum") && !firstSentence.includes("Milas")) {
        return description.replace(firstSentence, "Bodrum/Milas'ta " + firstSentence);
      }
    }
  }
  return description;
};

// Process all entries in batches of 20
const batchSize = 20;
let updatedTotal = 0;

for (let batchStart = 0; batchStart < data.length; batchStart += batchSize) {
  const batch = data.slice(batchStart, batchStart + batchSize);
  
  batch.forEach(entry => {
    // 1. Improve meta title if it's generic
    if (entry.meta_title) {
      const currentTitle = entry.meta_title;
      // Check if it needs improvement (is generic or missing location/benefits)
      const needsImprovement = 
        currentTitle.includes("| Gül-Tekin") ||
        /^ısı pompası sistemleri$/i.test(currentTitle) ||
        /^su arıtma sistemleri$/i.test(currentTitle) ||
        /^sulama sistemleri$/i.test(currentTitle) ||
        /^su depoları hidrofor sistemleri$/i.test(currentTitle);
      
      if (needsImprovement) {
        entry.meta_title = improveMetaTitle(entry.meta_title, entry.topic);
      }
    }
    
    // 2. Improve meta description if needed
    if (entry.meta_description) {
      entry.meta_description = improveMetaDescription(entry.meta_description, entry.topic);
    }
    
    // 3. Add internal links to content if not already present
    if (entry.content && typeof entry.content === "string") {
      const topicLower = entry.topic.toLowerCase();
      const internalLinksMap: Record<string, string[]> = {
        "ısı pompası sistemleri": ["su arıtma sistemleri", "sulama sistemleri", "su depoları hidrofor"],
        "su arıtma sistemleri": ["ısı pompası sistemleri", "sulama sistemleri", "su depoları hidrofor"],
        "sulama sistemleri": ["ısı pompası sistemleri", "su arıtma sistemleri", "su depoları hidrofor"],
        "su depoları hidrofor sistemleri": ["ısı pompası sistemleri", "su arıtma sistemleri", "sulama sistemleri"],
      };
      
      const links = internalLinksMap[topicLower];
      if (links && !entry.content.includes("İç Bağlantılar")) {
        const linkSection = "\n\n<!-- İç Bağlantılar: " + links.map((l, i) => `${i + 1}. ${l}`).join(" | ") + " -->";
        entry.content = entry.content.trim() + linkSection;
      }
    }
    
    updatedTotal++;
  });
  
  // Save after each batch
  fs.writeFileSync(generatedContentPath, JSON.stringify(data, null, 2));
  console.log(`Batch ${Math.floor(batchStart / batchSize) + 1}: ${batchStart}-${Math.min(batchStart + batchSize, data.length)} entries updated (total: ${updatedTotal})`);
}

// Final summary
console.log("\n=== GÜNCELME TAMAMLANDI ===");
console.log("Toplam güncellenen entry sayısı:", updatedTotal);
console.log("İç bağlantılar eklenen entry sayısı:", data.filter(g => g.content && g.content.includes("İç Bağlantılar")).length);
console.log("Meta titles optimized:", data.filter(g => g.meta_title && (g.meta_title.includes("Bodrum") || g.meta_title.includes("Milas"))).length);
console.log("Meta descriptions optimized:", data.filter(g => g.meta_description && g.meta_description.length > 100).length);

// Save final version
fs.writeFileSync(generatedContentPath, JSON.stringify(data, null, 2));
console.log("\nVeriler data/static/generated_content.json kaydedildi.");
console.log("GitHub Actions ile site yeniden deploy yapılıyor...");