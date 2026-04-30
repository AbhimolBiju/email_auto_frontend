# Plan for ComparisonTable.tsx

1. Container:
   - White background or light grey? The screenshot looks mostly white or light grey. Let's use `bg-[#f5f7fa]` for the whole screen if there's padding, but the component itself should be a block. The provided design has a white background for the whole table container.
2. Top Heading:
   - `<h1 className="text-center text-2xl font-bold text-slate-700 my-6">Car Insurance Comparison Table</h1>`
3. Top Bar (Customer Info):
   - Grid or Flex.
   - Left: `<button className="flex items-center text-indigo-600 font-semibold"><ChevronLeft /> Back</button>`
   - Right: A blue rounded div `bg-[#3D388D] text-white flex justify-around p-3 rounded-lg`. It contains:
     - Avatar & Name
     - Product
     - Created Date
4. Table Structure:
   - `<table className="w-full table-fixed border-separate" style={{ borderSpacing: '8px' }}>`
   - Using `borderSpacing: '8px'` gives us the gaps between cells!
5. Table Head (Providers):
   - `<tr>`
   - `<th>` empty
   - `<th>` for each provider in `COMPANIES`.
     - Card: white bg, border, rounded.
     - Logo (image)
     - Name (bold)
     - Plan name (italic grey)
6. Pricing Section:
   - `<tr>` `td colSpan=6`: Blue bar `bg-[#3D388D]` "💰 Pricing"
   - `<tr>`
     - `<td>` empty
     - `<td>` for each provider.
       - If `Sukoon` (index 2), background is `#5a5ac9` (or `HEADER_BG_COLOR`), text is white.
       - Total Price (bold, large)
       - Base + VAT (small)
       - Button "Buy Now" `bg-[#C79834]` (gold). If "Best Value", maybe add a small text with a star icon.
7. Other Sections (Vehicle Detail, Benefits, Optional Covers):
   - Map `COMPARISON_SECTIONS`.
   - Header row with `colSpan=6` blue bar.
   - Rows:
     - `<td>` Label (left aligned, `#f8f9fa` bg, border, rounded)
     - `<td>` Values (centered, `#f8f9fa` bg, border, rounded. Red X or Green Check).
8. Footer:
   - Blue div `bg-[#5C51C5] text-white p-4 rounded-lg flex justify-between`.

Colors based on image and data.ts:
HEADER_BG_COLOR = "#3D388D"
GOLD_COLOR = "#C79834"
Green Check = text-green-500
Red X = text-red-500

Let's check the providers list in `data.ts`.
COMPANIES: AWNIC, GIG, Sukoon, RAK, Tokio Marine.
In the screenshot, the logos are:
- Al Wathba (AWNIC)
- GIG Gulf (GIG)
- Sukoon
- RAK Insurance
- TOKIO MARINE

This exactly matches the `COMPANIES` array.
Pricing section amounts:
AWNIC: 1050 AED (Base 1000 + VAT 50)
GIG: 840 AED (Base 800 + VAT 50 ... wait, VAT is 40? Image says 840 AED, Base 800 + VAT 50? 800+50=850. Let's use `data.ts` values: 800+40=840.)
Sukoon: 829.50 AED (Base 790 + VAT 39.5)
RAK: 819 AED (Base 780 + VAT 39)
Tokio Marine: 1006.95 AED (Base 959 + VAT 47.95)

I'll write a script to generate the `ComparisonTable.tsx` file.
