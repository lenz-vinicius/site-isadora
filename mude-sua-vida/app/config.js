// Configuração do app. Preencha quando o Supabase e os links estiverem prontos.
// Enquanto SUPABASE_URL estiver vazio, o app roda em "modo de teste":
// qualquer e-mail e senha entram e tudo fica salvo só neste aparelho.
window.MSV_CONFIG = {
  SUPABASE_URL: 'https://lnmelegvfliuogjjeywz.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_UPB379zsxjJzCuO8x3rG0Q_kcvAmBdA', // chave pública (pode ficar no site)

  // Contato (menu "Fale com a gente")
  WHATSAPP: '',            // só números, com DDI e DDD, ex.: 5511999999999
  EMAIL: '',               // ex.: contato@seudominio.com.br

  // Link de compra / assinatura do Viva Sua Vida (Greenn). Vazio = "em breve".
  MUDE_URL: 'https://payfast.greenn.com.br/auevr7b/offer/saSB6B', // checkout dos 9 dias (desbloquear)
  MUDE_PRECO: '27',
  VIVA_URL: 'https://payfast.greenn.com.br/r6eja8s/offer/lTDvZz',

  // Arquivos de áudio: audios/dia-01.mp3 ... audios/dia-09.mp3
  AUDIO_PATH: 'audios/dia-{nn}.mp3',
  VIVA_GRATIS: 3, // práticas abertas pra quem comprou os 9 dias
  VIVA_AUDIO_PATH: 'audios/viva/pratica-{nn}.mp3',

  // Tema: de dia (das 6h às 18h) claro, fora disso escuro.
  DIA_INICIO: 6,
  NOITE_INICIO: 18,
};
