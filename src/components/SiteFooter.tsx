import {
    SiFacebook,
    SiInstagram,
    SiX,
    SiYoutube,
} from "@icons-pack/react-simple-icons";
import { Bell, Palette, Wallet } from "lucide-react";
type IconProps = { size?: number; color?: string; "aria-hidden"?: boolean | "true" | "false" };

function LinkedinIcon({ size = 16, color = "currentColor", ...rest }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill={color}
            {...rest}
        >
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
    );
}

const socials = [
    { name: "Facebook", Icon: SiFacebook },
    { name: "Instagram", Icon: SiInstagram },
    { name: "Twitter", Icon: SiX },
    { name: "LinkedIn", Icon: LinkedinIcon },
    { name: "YouTube", Icon: SiYoutube },
];

const features = [
    {
        Icon: Wallet,
        title: "Segurança da carteira",
        text: "Proteja sua carteira e colecione arte digital verificada com confiança.",
    },
    {
        Icon: Palette,
        title: "Criadores em destaque",
        text: "Conheça artistas, estúdios e comunidades que moldam a cultura digital na rede.",
    },
    {
        Icon: Bell,
        title: "Alertas de lançamentos",
        text: "Receba calendários de cunhagem, novidades de listas de acesso e análises do mercado.",
    },
];

const columns = [
    {
        title: "Meu perfil",
        items: ["Meu perfil", "Minha coleção", "Atividade", "Estúdio do criador", "Lista de desejos"],
    },
    {
        title: "Central de ajuda",
        items: ["Central de ajuda", "Como comprar NFTs", "Carteira e segurança", "Política do marketplace", "Reportar um problema"],
    },
    {
        title: "Coleções",
        items: ["Arte digital", "Fotografia", "Música", "Arte 3D", "Utilidade"],
    },
];

const divider = "lg:border-l lg:border-[#D28A4C] lg:pl-[16px]";

export function SiteFooter() {
    return (
        <footer className="mt-[96px] pb-[120px] lg:pb-0">
            {/* Faixa 1: destaques + newsletter */}
            <div className="grid gap-[32px] bg-[#241612] p-[32px] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.35fr] lg:gap-[16px]">
                {features.map(({ Icon, title, text }, i) => (
                    <div
                        key={title}
                        className={`flex flex-col gap-[12px] ${i > 0 ? divider : ""}`}
                    >
                        <div
                            aria-hidden="true"
                            className="flex h-[74px] w-[74px] items-center justify-center rounded-full bg-[#D28A4C] text-[#140D0A]"
                        >
                            <Icon size={32} />
                        </div>
                        <h3 className="text-[17px] leading-[20px] font-bold text-[#F5F1EB]">{title}</h3>
                        <p className="text-[14px] leading-[22px] text-[#CFB28C]">{text}</p>
                    </div>
                ))}

                <div className={`flex flex-col gap-[16px] ${divider}`}>
                    <h3 className="text-[18px] leading-[24px] font-bold text-[#F5F1EB]">
                        Antecipe-se ao próximo lançamento
                    </h3>
                    <div className="flex h-[40px] overflow-hidden rounded-[6px] bg-[#38220F] shadow-[0_0_20px_rgba(10,6,4,0.45)]">
                        <input
                            type="email"
                            disabled
                            aria-label="E-mail para receber novidades"
                            placeholder="digite seu e-mail..."
                            className="min-w-0 flex-1 bg-transparent px-[12px] text-[14px] text-[#F5F1EB] placeholder:text-[#B39463]"
                        />
                        <button
                            type="button"
                            disabled
                            className="bg-[#D28A4C] px-[16px] text-[18px] font-bold text-[#140D0A] disabled:cursor-not-allowed disabled:opacity-80"
                        >
                            Enviar
                        </button>
                    </div>
                    <p className="text-[13px] leading-[22px] text-[#CFB28C]">
                        Receba lançamentos selecionados, histórias de criadores e recompensas para colecionadores na sua caixa de entrada.
                    </p>
                </div>
            </div>

            {/* Faixa 2: marca + contato */}
            <div className="flex flex-col gap-[12px] bg-[#38220F] p-[32px] text-[14px] leading-[22px] text-[#F5F1EB] lg:flex-row lg:items-center lg:justify-between">
                <span className="font-bold tracking-[0.1em]">KURIO</span>
                <p>Feito para colecionadores, criadores e cultura</p>
                <p>contato@email.com</p>
                <p>+55 11 4002 8922</p>
            </div>

            {/* Faixa 3: colunas de links */}
            <div className="grid gap-[32px] bg-[#241612] p-[32px] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_228px] lg:gap-[48px]">
                {columns.map((col) => (
                    <div key={col.title} className="flex flex-col gap-[8px]">
                        <h3 className="text-[18px] leading-[16px] font-bold text-[#F5F1EB]">{col.title}</h3>
                        <ul className="text-[14px] leading-[30px] text-[#F5F1EB]">
                            {col.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div className="flex flex-col gap-[32px]">
                    <div className="flex flex-col gap-[20px]">
                        <h3 className="text-[18px] leading-[16px] font-bold text-[#F5F1EB]">Redes sociais</h3>
                        <ul className="flex gap-[10px]">
                            {socials.map(({ name, Icon }) => (
                                <li key={name}>
                                    <span
                                        role="img"
                                        aria-label={name}
                                        className="flex h-[30px] w-[30px] items-center justify-center rounded-[4px] border border-[#D28A4C] text-[#D28A4C]"
                                    >
                                        <Icon size={16} color="currentColor" aria-hidden="true" />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-[12px]">
                        <h3 className="text-[18px] leading-[16px] font-bold whitespace-nowrap text-[#F5F1EB]">
                            Carteiras compatíveis
                        </h3>
                        <p className="rounded-[6px] border border-[#55321F] bg-[#38220F] px-[8px] py-[6px] text-center text-[9px] leading-[12px] font-bold tracking-[0.1px] whitespace-nowrap text-[#E89B55]">
                            METAMASK · WALLETCONNECT · COINBASE
                        </p>
                    </div>
                </div>
            </div>

            <p className="py-[16px] text-center text-[14px] leading-[30px] text-[#F5F1EB]">
                © 2026 Kurio. Propriedade digital para todos.
            </p>
        </footer>
    );
}