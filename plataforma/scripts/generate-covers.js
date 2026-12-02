const fs = require("fs");
const path = require("path");

const outputDir = path.join(__dirname, "..", "public", "img", "cursos");

if (!fs.existsSync(outputDir)) {
	fs.mkdirSync(outputDir, { recursive: true });
}

const courses = [
	{ slug: "assistente-financeiro", title: "Assistente\nFinanceiro", icon: "chart-line", color: "#FF6A00" },
	{ slug: "assistente-contabil", title: "Assistente\nContábil", icon: "calculator", color: "#FF8C00" },
	{ slug: "assistente-rh", title: "Assistente\nde RH", icon: "id-card", color: "#FF6A00" },
	{ slug: "recrutamento-selecao", title: "Recrutamento\ne Seleção", icon: "users-viewfinder", color: "#FF8C00" },
	{ slug: "secretariado", title: "Secretariado e\nAdministração", icon: "folder-open", color: "#FF6A00" },
	{ slug: "auxiliar-administrativo", title: "Auxiliar\nAdministrativo", icon: "briefcase", color: "#FF8C00" },
	{ slug: "recepcionista", title: "Recepcionista", icon: "bell-concierge", color: "#FF6A00" },
	{ slug: "atendimento-cliente", title: "Atendimento ao\nCliente de Excelência", icon: "headset", color: "#FF8C00" },
	{ slug: "operador-caixa", title: "Operador\nde Caixa", icon: "cash-register", color: "#FF6A00" },
	{ slug: "excel", title: "Excel do Básico\nao Intermediário", icon: "file-excel", color: "#22C55E" },
	{ slug: "word", title: "Microsoft Word\nBásico ao Intermediário", icon: "file-word", color: "#3B82F6" },
	{ slug: "cuidador-idosos", title: "Cuidador\nde Idosos", icon: "hand-holding-heart", color: "#EC4899" },
	{ slug: "auxiliar-farmacia", title: "Auxiliar\nde Farmácia", icon: "prescription-bottle-medical", color: "#14B8A6" },
	{ slug: "porteiro", title: "Porteiro e Controlador\nde Acesso", icon: "building-shield", color: "#FF6A00" },
	{ slug: "apontador-obras", title: "Apontador\nde Obras", icon: "helmet-safety", color: "#F59E0B" },
	{ slug: "auxiliar-logistica", title: "Auxiliar\nde Logística", icon: "boxes-stacked", color: "#FF8C00" },
	{ slug: "suporte-ti", title: "Assistente de Suporte\nTécnico de TI", icon: "screwdriver-wrench", color: "#6366F1" },
	{ slug: "garcom", title: "Garçom", icon: "wine-glass", color: "#EF4444" },
	{ slug: "manobrista", title: "Manobrista e Controlador\nde Estacionamento", icon: "car-side", color: "#3B82F6" },
	{ slug: "auxiliar-ecommerce", title: "Auxiliar\nde E-commerce", icon: "store", color: "#8B5CF6" },
	{ slug: "teste-disc", title: "Avaliação Comportamental\nTeste de DISC", icon: "brain", color: "#EC4899" },
	{ slug: "assistente-dp", title: "Assistente de\nDepartamento Pessoal", icon: "file-contract", color: "#FF6A00" },
	{ slug: "secretaria", title: "Secretária\nExecutiva", icon: "user-tie", color: "#FF8C00" },
	{ slug: "vigia", title: "Vigia", icon: "eye", color: "#64748B" },
];

// FontAwesome SVG paths (simplified)
const iconPaths = {
	"chart-line": '<path d="M320 480c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H320zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H320zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H320zM160 480c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H160zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H160zm320 128c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H480zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H480zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H480z"/>',
	"calculator": '<path d="M128 32C92.7 32 64 60.7 64 96v320c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H128zM192 96h64c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H192c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16zm128 0h64c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H320c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16zm128 0h64c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H448c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16zM192 224h64c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H192c-8.8 0-16-7.2-16-16V240c0-8.8 7.2-16 16-16zm128 0h64c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H320c-8.8 0-16-7.2-16-16V240c0-8.8 7.2-16 16-16zm128 0h64c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H448c-8.8 0-16-7.2-16-16V240c0-8.8 7.2-16 16-16zM192 352h256c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H192c-8.8 0-16-7.2-16-16V368c0-8.8 7.2-16 16-16z"/>',
	"id-card": '<path d="M64 96c0-35.3 28.7-64 64-64H512c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H128c-35.3 0-64-28.7-64-64V96zM352 352c32.8 0 59.3-26.6 59.3-59.3c0-32.8-26.6-59.3-59.3-59.3s-59.3 26.6-59.3 59.3c0 32.8 26.6 59.3 59.3 59.3zM192 176c0-8.8 7.2-16 16-16h64c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H208c-8.8 0-16-7.2-16-16V176z"/>',
	"users-viewfinder": '<circle cx="192" cy="192" r="64"/><circle cx="384" cy="192" r="64"/><circle cx="288" cy="352" r="64"/>',
	"folder-open": '<path d="M64 96c0-35.3 28.7-64 64-64H288l64 64h160c35.3 0 64 28.7 64 64v256c0 35.3-28.7 64-64 64H128c-35.3 0-64-28.7-64-64V96z"/>',
	"briefcase": '<path d="M128 64c0-35.3 28.7-64 64-64H384c35.3 0 64 28.7 64 64v64h64c35.3 0 64 28.7 64 64v224c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V192c0-35.3 28.7-64 64-64h64V64z"/>',
	"bell-concierge": '<path d="M288 0c-53 0-96 43-96 96v32H96c-53 0-96 43-96 96v192c0 17.7 14.3 32 32 32h416c17.7 0 32-14.3 32-32V224c0-53-43-96-96-96H288V96c0-53-43-96-96-96z"/>',
	"headset": '<path d="M256 80c-88.4 0-160 71.6-160 160v48c0 53 43 96 96 96h32c17.7 0 32-14.3 32-32V240c0-17.7-14.3-32-32-32H176v-8c0-44.2 35.8-80 80-80s80 35.8 80 80v8H288c-17.7 0-32 14.3-32 32v112c0 17.7 14.3 32 32 32h32c53 0 96-43 96-96V240c0-88.4-71.6-160-160-160z"/>',
	"cash-register": '<path d="M64 128c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64v64H64V128zM32 256h512v192c0 35.3-28.7 64-64 64H96c-35.3 0-64-28.7-64-64V256z"/>',
	"file-excel": '<path d="M64 0C28.7 0 0 28.7 0 64V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V173.3c0-17-6.7-33.3-18.7-45.3L310.7 9.3C298.7-2.7 282.3-7 265.3-7H64z"/>',
	"file-word": '<path d="M64 0C28.7 0 0 28.7 0 64V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V173.3c0-17-6.7-33.3-18.7-45.3L310.7 9.3C298.7-2.7 282.3-7 265.3-7H64z"/>',
	"hand-holding-heart": '<path d="M288 160c0-44.2-35.8-80-80-80s-80 35.8-80 80c0 68.3 80 128 80 128s80-59.7 80-128z"/>',
	"prescription-bottle-medical": '<path d="M128 0C92.7 0 64 28.7 64 64v320c0 35.3 28.7 64 64 64h256c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64H128z"/>',
	"building-shield": '<path d="M128 64c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H192c-35.3 0-64-28.7-64-64V64z"/>',
	"helmet-safety": '<path d="M256 32C150 32 64 118 64 224v32c0 17.7 14.3 32 32 32h320c17.7 0 32-14.3 32-32V224C448 118 362 32 256 32z"/>',
	"boxes-stacked": '<path d="M64 160c0-35.3 28.7-64 64-64h384c35.3 0 64 28.7 64 64v96H64V160zm0 160h512v96c0 35.3-28.7 64-64 64H128c-35.3 0-64-28.7-64-64V320z"/>',
	"screwdriver-wrench": '<path d="M416 96c0-53-43-96-96-96s-96 43-96 96c0 20.5 6.5 39.5 17.5 55L96 336c-31.2 31.2-31.2 81.9 0 113.1s81.9 31.2 113.1 0L394.5 263.5C410.5 274.5 429.5 281 450 281c53 0 96-43 96-96s-43-96-96-96z"/>',
	"wine-glass": '<path d="M256 0C176 0 112 64 112 144v16c0 61.9 50.1 112 112 112h64c61.9 0 112-50.1 112-112V144C400 64 336 0 256 0zM192 416c-35.3 0-64 28.7-64 64s28.7 64 64 64h128c35.3 0 64-28.7 64-64s-28.7-64-64-64H192z"/>',
	"car-side": '<path d="M64 192c0-53 43-96 96-96h320c53 0 96 43 96 96v96c0 53-43 96-96 96H160c-53 0-96-43-96-96V192z"/>',
	"store": '<path d="M64 96c0-35.3 28.7-64 64-64h384c35.3 0 64 28.7 64 64v32H64V96zM32 192h512v224c0 35.3-28.7 64-64 64H96c-35.3 0-64-28.7-64-64V192z"/>',
	"brain": '<path d="M256 32C150 32 64 118 64 224c0 70.7 57.3 128 128 128h128c70.7 0 128-57.3 128-128C448 118 362 32 256 32z"/>',
	"file-contract": '<path d="M64 0C28.7 0 0 28.7 0 64V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V173.3c0-17-6.7-33.3-18.7-45.3L310.7 9.3C298.7-2.7 282.3-7 265.3-7H64z"/>',
	"user-tie": '<circle cx="256" cy="128" r="96"/><path d="M128 288c0-70.7 57.3-128 128-128s128 57.3 128 128v160H128V288z"/>',
	"eye": '<path d="M256 96C150 96 64 176 64 256s86 160 192 160 192-80 192-160S362 96 256 96zm0 256c-53 0-96-43-96-96s43-96 96-96 96 43 96 96-43 96-96 96z"/>',
};

function generateSVG(course) {
	const lines = course.title.split("\n");
	const lineHeight = 42;
	const startY = 280 - ((lines.length - 1) * lineHeight) / 2;

	const textElements = lines
		.map(
			(line, i) =>
				`    <text x="300" y="${startY + i * lineHeight}" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="36" fill="white" text-anchor="middle" letter-spacing="1">${line.toUpperCase()}</text>`
		)
		.join("\n");

	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0B0D12"/>
      <stop offset="100%" style="stop-color:#181C25"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${course.color}"/>
      <stop offset="100%" style="stop-color:#FFA51F"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="600" height="450" fill="url(#bg)" rx="16"/>
  <rect x="20" y="20" width="560" height="410" rx="12" fill="none" stroke="${course.color}" stroke-width="1" opacity="0.2"/>
  <circle cx="300" cy="160" r="60" fill="url(#accent)" filter="url(#glow)" opacity="0.9"/>
  <g transform="translate(268, 128) scale(0.13)" fill="white">
    ${iconPaths[course.icon] || iconPaths["briefcase"]}
  </g>
${textElements}
  <text x="300" y="380" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="14" fill="#FFA51F" text-anchor="middle" letter-spacing="3" opacity="0.8">EMPREGO EM FOCO CURSOS</text>
  <text x="300" y="410" font-family="Inter, Arial, sans-serif" font-weight="500" font-size="12" fill="#9CA3AF" text-anchor="middle" letter-spacing="2">CERTIFICADO INCLUSO · 100H</text>
</svg>`;
}

let created = 0;
let skipped = 0;

for (const course of courses) {
	const filePath = path.join(outputDir, `${course.slug}.jpg`);
	const svgPath = path.join(outputDir, `${course.slug}.svg`);

	// Generate SVG cover
	fs.writeFileSync(svgPath, generateSVG(course));
	created++;
	console.log(`✅ ${course.slug}.svg`);
}

console.log(`\n🎨 ${created} capas SVG geradas em ${outputDir}`);