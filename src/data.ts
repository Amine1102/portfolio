import soc from './assets/soc.webp'
export type Lang = 'fr' | 'en'
export type Tag = 'dev' | 'devsecops' | 'secu'
type T = Record<Lang, string>
export const tags: Record<Tag, T> = { dev: { fr: 'Développement', en: 'Development' }, devsecops: { fr: 'DevSecOps', en: 'DevSecOps' }, secu: { fr: 'Sécurité', en: 'Security' } }
export const projects: { name: T; text: T; stack: string; tags: Tag[]; link?: string; img?: string }[] = [
  { name: { fr: 'Fidelyxa', en: 'Fidelyxa' }, tags: ['dev', 'devsecops'], link: 'https://fidelyxa.com', stack: 'Symfony 7, PHP 8, PostgreSQL, Docker, Nginx, Stripe',
    text: { fr: 'Plateforme SaaS que j’ai co-fondée : les commerçants passent leurs cartes de fidélité sur Apple Wallet. API REST sécurisée par JWT, scan de QR code, abonnements et déploiement conteneurisé.', en: 'A SaaS platform I co-founded that moves shop loyalty cards into Apple Wallet. JWT-secured REST API, QR code scanning, subscriptions and containerised deployment.' } },
  { name: { fr: 'SOAR de réponse à incident (SFR)', en: 'Incident response SOAR (SFR)' }, tags: ['dev', 'devsecops', 'secu'], stack: 'PHP, Symfony, Kubernetes, GitLab CI/CD',
    text: { fr: 'Outil interne qui automatise la remédiation, comme le blocage de comptes compromis. Conçu, développé et déployé sur Kubernetes.', en: 'Internal tool that automates remediation, such as locking compromised accounts. Designed, built and deployed on Kubernetes.' } },
  { name: { fr: 'Mini SOC sur Azure', en: 'Mini SOC on Azure' }, tags: ['secu'], img: soc, stack: 'Microsoft Sentinel, Azure, Windows 10',
    text: { fr: 'Un honeypot a reçu plus de 60 000 tentatives de connexion échouées en 24 heures. J’ai corrélé les logs et cartographié l’origine des attaques.', en: 'A honeypot received over 60,000 failed login attempts in 24 hours. I correlated the logs and mapped where the attacks came from.' } },
  { name: { fr: 'Adhkari, application iOS', en: 'Adhkari, iOS app' }, tags: ['dev'], stack: 'Swift, Git', link: 'https://apps.apple.com/fr/app/adhkari/id6749020754',
    text: { fr: 'Publiée sur l’App Store pour suivre ses lectures et prières quotidiennes. Plus de 250 téléchargements, plus de 20 avis, note de 5/5.', en: 'Published on the App Store to track daily readings and prayers. Over 250 downloads, 20+ reviews, rated 5/5.' } },
]
export const path: { date: string; title: T }[] = [
  { date: '08/2026 –', title: { fr: 'Co-fondateur, Fidelyxa', en: 'Co-founder, Fidelyxa' } },
  { date: '10/2022 – 09/2025', title: { fr: 'Ingénieur DevSecOps en alternance, SFR', en: 'DevSecOps engineer (work-study), SFR' } },
  { date: '02/2025 – 05/2025', title: { fr: 'MSc Cyber Security and Digital Forensics, UWTSD Swansea', en: 'MSc Cyber Security and Digital Forensics, UWTSD Swansea' } },
  { date: '09/2022 – 09/2025', title: { fr: 'Cycle ingénieur cybersécurité, ISEP Paris', en: 'Cybersecurity engineering degree, ISEP Paris' } },
  { date: '04/2021 – 06/2021', title: { fr: 'Stage développeur web et réseau, iMSA', en: 'Web and network intern, iMSA' } },
  { date: '09/2021 – 06/2022', title: { fr: 'CPGE ATS, Lycée Jean Jaurès', en: 'ATS preparatory class, Lycée Jean Jaurès' } },
  { date: '09/2019 – 06/2021', title: { fr: 'DUT Informatique, Sorbonne Paris Nord', en: 'Two-year CS degree, Sorbonne Paris Nord' } },
]
export const skills: Record<Tag, string> = {
  dev: 'PHP, Symfony, Python, Java, JavaScript, Swift, PostgreSQL, API REST',
  devsecops: 'Docker, Kubernetes, GitLab CI/CD, Azure, AWS, Linux, Bash, Nginx',
  secu: 'OWASP Top 10, Burp Suite, OWASP ZAP, Microsoft Sentinel, ELK',
}
export const ui = {
  fr: { title: 'Je développe et je sécurise des applications.', role: 'Ingénieur DevSecOps en Île-de-France', cv: 'Télécharger mon CV', all: 'Tout', work: 'Projets', skills: 'Compétences', path: 'Parcours', certs: 'En préparation sur HackTheBox Academy : CDSA et CBBH.', contact: 'Me contacter', name: 'Nom', reach: 'E-mail ou téléphone', msg: 'Message', send: 'Envoyer', sending: 'Envoi…', ok: 'Message envoyé. Je vous réponds dès que possible.', ko: 'L’envoi a échoué. Réessayez ou écrivez à amine.laimeche@gmail.com.', theme: 'Changer de thème', visit: 'Voir le site' },
  en: { title: 'I build applications and I secure them.', role: 'DevSecOps engineer based near Paris', cv: 'Download my résumé (French)', all: 'All', work: 'Projects', skills: 'Skills', path: 'Background', certs: 'Preparing CDSA and CBBH on HackTheBox Academy.', contact: 'Contact me', name: 'Name', reach: 'Email or phone', msg: 'Message', send: 'Send', sending: 'Sending…', ok: 'Message sent. I will reply as soon as I can.', ko: 'Sending failed. Try again or email amine.laimeche@gmail.com.', theme: 'Switch theme', visit: 'Visit website' },
}
