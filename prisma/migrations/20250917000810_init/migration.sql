-- CreateTable
CREATE TABLE "public"."veiculo" (
    "id" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "anoFabricacao" INTEGER NOT NULL,
    "placa" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "veiculo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."acessorio" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "veiculoId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "acessorio_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."acessorio" ADD CONSTRAINT "acessorio_veiculoId_fkey" FOREIGN KEY ("veiculoId") REFERENCES "public"."veiculo"("id") ON DELETE CASCADE ON UPDATE CASCADE;
