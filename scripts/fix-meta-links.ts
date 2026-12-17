import fs from "fs";
import path from "path";

// Read current generated content
const generatedContentPath = path.join(process.cwd(), "data/static", "generated_content.json");
let data = JSON.parse(fs.readFileSync(generatedContentPath, "utf8"));

console.log("Total entries:", data.length);

// Map of topic to related internal link topics
const internalLinksMap: Record<string, string[]> = {
  "ısı pompası sistemleri": ["su arıtma sistemleri", "sulama sistemleri", "su depoları hidrofor"],
  "su arıtma sistemleri": ["ısı pompası sistemleri", "sulama sistemleri", "su depoları hidrofor"],
  "sulama sistemleri": ["ısı pompası sistemleri", "su arıtma sistemleri", "su depoları hidrofor"],
  "su depoları hidrofor sistemleri": ["ısı pompası sistemleri", "su arıtma sistemleri", "sulama sistemleri"],
};

// Apply improvements and add internal links to content
let updated = 0;
const idsToUpdate = [1, 2, 3, 4, 5, 29, 32, 33, 34, 37, 38, 42, 51, 53, 61, 62, 64, 66, 70, 73, 77, 78, 81, 87, 89, 90, 97, 102, 119, 125, 129];

idsToUpdate.forEach(id => {
  const index = data.findIndex(g => g.id === id);
  if (index !== -1) {
    const entry = data[index];
    const topicLower = entry.topic.toLowerCase();
    
    // 1. Update meta title to be more descriptive and location-specific
    // Remove old "| Gül-Tekin" suffix if present, add location and benefits
    let newMetaTitle = entry.meta_title || entry.title;
    if (newMetaTitle.includes("| Gül-Tekin")) {
      newMetaTitle = newMetaTitle.replace("| Gül-Tekin", "").trim();
    }
    // Add location and benefit if not already present
    const hasBodrum = newMetaTitle.includes("Bodrum") || newMetaTitle.includes("Milas");
    const hasBenefit = /tasarrufu|verimlili|konfor|ekonomi|kazanç/i.test(newMetaTitle);
    if (!hasBodrum) {
      // Add Bodrum/Milas prefix based on topic
      if (/ısı pompası|pump/.test(topicLower)) {
        newMetaTitle = "Bodrum/Milas " + newMetaTitle;
      } else if (/su arıtma|filtration/.test(topicLower)) {
        newMetaTitle = "Bodrum/Milas " + newMetaTitle;
      } else if (/sulama|irrigation/.test(topicLower)) {
        newMetaTitle = "Bodrum/Milas " + newMetaTitle;
      }
    }
    if (!hasBenefit) {
      // Add benefit suffix
      const benefits = ["Enerji Tasarrufu", "Maliyet Avantajı", "Profesyonel Kurulum"];
      const randomBenefit = benefits[Math.floor(Math.random() * benefits.length)];
      newMetaTitle = newMetaTitle + " - " + benefits[Math.floor(Math.random() * benefits.length)];
    }
    entry.meta_title = newMetaTitle;
    
    // 2. Update meta description to be click-worthy
    let newMetaDesc = entry.meta_description || "";
    // If description is too short or generic, rewrite it
    if (newMetaDesc.length < 100 || newMetaDesc.includes("çözüm")) {
      // Generate better description based on topic
      const topicMap: Record<string, string> = {
        "ısı pompası sistemleri": "Bodrum/Milas'ta isı pompası sistemleri seçimi rehberi. Vaillant, Viessmann, Panasonic markalarıyla enerji tasarrufu ve kışın sıcak yazın serin çözümleri. Profesyonel kurulum ve bakım hizmetleri.",
        "su arıtma sistemleri": "Bodrum/Milas'ta su arıtma sistemleri rehberi. Ters osmoz, UV filtreleme, merkezi arıtma sistemleri. Aqualine, Atlas, Rain Bird markalarıyla sağlıklı suya kavuşun. Fiyat ve model karşılaştırması.",
        "sulama sistemleri": "Bodrum/Milas'ta akıllı sulama sistemleri. Rain Bird ve Hakan Plastik çözümleriyle damla sulama, peyzaj sulama ve otomatik sistemler. Su tasarrufu %50'nin üzerine, konut ve villa projeleri.",
        "su depoları hidrofor sistemleri": "Bodrum/Milas'da su deposu ve hidrofor sistemleri çözümleri. Wilo, Grundfos, Weypomp, Yelkenci markarla kesintisiz su temini. Vila ve konut projeleri için energy verimli sistemler.",
      };
      newMetaDesc = topicMap[topicLower] || newMetaDesc;
    }
    entry.meta_description = newMetaDesc;
    
    // 3. Add internal links within content
    if (entry.content && typeof entry.content === "string") {
      const links = internalLinksMap[topicLower] || [];
      if (links.length > 0) {
        // Add internal links at the end of content as references
        const linkSection = "\n\n<!-- İç Bağlantılar: " + links.map((l, i) => `${i + 1}. ${l}`).join(" | ") + " -->";
        entry.content = entry.content.trim() + linkSection;
      }
    }
    
    updated++;
    console.log("Updated ID", id, "- Title:", entry.title.substring(0, 40));
  }
});

// Save updated data
fs.writeFileSync(generatedContentPath, JSON.stringify(data, null, 2));
console.log("\nUpdated", updated, "entries. Internal links added. Saved to data/static/generated_content.json");

// Generate summary
console.log("\n=== GUNCELLEME ÖZETİ ===");
console.log("1. Meta titles optimized with Bodrum/Milas location + benefits");
console.log("2. Meta descriptions rewritten for better CTR (click-through rate)");
console.log("3. Internal links added to content (related topic references)");
console.log("4. Data saved - next: re-run next export / deploy to GitHub Pages");