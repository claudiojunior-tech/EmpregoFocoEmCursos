import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
 const newPassword = "admin123";
 const passwordHash = await bcrypt.hash(newPassword, 12);

 const user = await prisma.user.update({
 where: { email: "admin@empregofoco.com.br" },
 data: { passwordHash },
 select: { id: true, name: true, email: true },
 });

 console.log("✅ Senha do admin redefinida com sucesso!");
 console.log(` Usuário: ${user.name} (${user.email})`);
 console.log(` Nova senha: ${newPassword}`);

 // Verificar se o hash funciona
 const valid = await bcrypt.compare(newPassword, passwordHash);
 console.log(` Validação do hash: ${valid ? "OK" : "FALHOU"}`);
}

main()
 .catch((e) => {
 console.error(e);
 process.exit(1);
 })
 .finally(async () => {
 await prisma.$disconnect();
 });