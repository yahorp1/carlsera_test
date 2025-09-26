interface MenuItem {
    id: number;
    title: string;
    class_name?:string;
    link: string;
    has_dropdown: boolean;
    sub_menus?: {
        link: string;
        title: string;
    }[];
    menu_column?: {
        id: number;
        mega_title: string;
        mega_menus: {
            link: string;
            title: string;
        }[];
    }[]
}[];

const menu_data: MenuItem[] = [
    {
        id: 1,
        has_dropdown: true,
        title: "Dashboard",
        link: "/dashboard",
        sub_menus: [
            { link: "/dashboard/dst-properties", title: "DST Properties" },
            { link: "/dashboard/reit-properties", title: "REIT Properties" },
            { link: "/dashboard/portfolio", title: "Portfolio" },
            { link: "/dashboard/tools", title: "Financial Tools" },
            { link: "/dashboard/resources", title: "Resources" },
            { link: "/dashboard/ai-copilot", title: "AI Copilot" },
        ],
    },
];

export default menu_data;