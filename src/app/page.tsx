"use client";
import { useLocalStorage } from "@/components/shared/useLocalStorage";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Home() {
    const notify = () => toast("Hallo !");
    const [language] = useLocalStorage("language");
    const headText = language === "en" ? "Template" : "თემპლეტი";
    const buttonText = language === "en" ? "HELLO BUTTON" : "გამარჯობა ღილაკი";
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    if (!isHydrated) return null;

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center">
            <main className="flex flex-col justify-center items-center">
                <h1 className="text-4xl text-white font-bold mb-4">{headText}</h1>
                <button
                    onClick={notify}
                    className="text-lg text-white bg-purple-600 hover:bg-purple-700 font-black py-3 px-6 rounded-lg"
                >
                    {buttonText}
                </button>
            </main>
        </div>
    );
}
