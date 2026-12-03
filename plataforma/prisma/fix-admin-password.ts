import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

// Uso: npx tsx prisma/fix-admin-password.ts "NovaSenhaForte"
const prisma = new PrismaClient();

async function main() {
 const newPassword = process.argv[2];
 if (!newPassword || newPassword.length < 8) {
  console.error("❌ Informe a nova senha (mínimo 8 caracteres).");
  console.error('   Exemplo: npx tsx prisma/fix-admin-password.ts "MinhaSenhaForte2026"');
  process.exit(1);
 }

 const passwordHash = await bcrypt.hash(newPassword, 12);

 const user = await prisma.user.update({
  where: { email: "admin@empregofoco.com.br" },
  data: { passwordHash },
  select: { name: true, email: true },
 });

 console.log("✅ Senha da administradora alterada com sucesso!");
 console.log(`   Usuário: ${user.name} (${user.email})`);
}

main()
 .catch((e) => {
  console.error(e);
  process.exit(1);
 })
 .finally(async () => {
  await prisma.$disconnect();
 });
