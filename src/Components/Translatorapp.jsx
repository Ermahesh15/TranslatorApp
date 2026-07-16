import React, { use, useState } from "react";
import { languages } from "../languagesData";

export const Translatorapp = ({ onClose }) => {
    const [selectedLangfrom, setSelectedLangfrom] = useState("en");
    const [selectedLangto, setSelectedLangto] = useState("en");
    const [showLanguages, setShowLanguages] = useState(false);
    const [currentLangSelection, setCurrentLangSelection] = useState(null);
    const [inputText, setInputText] = useState("");
    const [translateText, setTranslateText] = useState("");
    const [translatedText, setTranslatedText] = useState("");
    const [charCount, setCharCount] = useState(0)
    const maxChars = 200

    const handleLangClick = (type) => {
        setCurrentLangSelection(type);
        setShowLanguages(true);
    };

    const hadleLangSelect = (langCode) => {
        if (currentLangSelection === 'from') {
            setSelectedLangfrom(langCode);
        } else {
            setSelectedLangto(langCode);
        }
        setShowLanguages(false);
    }
    const handelSwapLang = () => {
        setSelectedLangfrom(selectedLangto)
        setSelectedLangto(selectedLangfrom)
    }

    const handelInputChange = (e) => {
        const value = e.target.value
        if(value.length <= maxChars){
            setInputText(value)
            setCharCount(value.length)
        }
    }

    const handelKeyDown = (e) =>{
        if(e.key === "Enter"){
            e.preventDefault();
            handelTranslate()
        }
    }
    const handelTranslate = async () => {
        if (!inputText.trim()) {
            setTranslatedText("")
            return
        }
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${selectedLangfrom}|${selectedLangto}`)
        const data = await response.json()
        setTranslatedText(data.responseData.translatedText)
    }


    return (
        <div className="w-full flex flex-col gap-y-4 justify-center items-center px-8 pt-12 pb-6 relative gap-2">
            <button className="absolute top-4 right-4" onClick={onClose}>
                <i className="fa-solid fa-xmark text-xl text-gray-300"></i>
            </button>
            <div className="w-full min-h-20 text-gray-700 rounded-lg flex justify-center items-center px-4 bg-gradient-to-l from-[#fceabb] to-[#ba42c0] mb-4">
                <div className="language" onClick={() => handleLangClick("from")}>
                    {languages[selectedLangfrom] || "English"}
                </div>
                <i className="fa-solid fa-arrows-rotate text-2xl mx-8 cursor-pointer" onClick={handelSwapLang}></i>
                <div className="language" onClick={() => handleLangClick("to")}>
                    {languages[selectedLangto] || "English"}
                </div>
            </div>
            {showLanguages && (
                <div className="w-[calc(100%-4rem)] h-[calc(100%-9rem)] bg-gradient-to-l from-[#fceabb] to-[#ba42c0] absolute top-32 left-8 z-10 rounded shadow-lg p-4 overflow-y-scroll scrollbar-hide">
                    <ul>
                        {Object.entries(languages).map(([code, name]) => (
                            <li onClick={() => hadleLangSelect(code)} className="cursor-pointer hover:bg-[#842889] duration-200 p-2 rounded text-white " key={code}>{name}</li>
                        ))}

                    </ul>
                </div>
            )}
            <div className="w-full relative">
                <textarea className="textarea text-white" name="" id="" value={inputText || ""} onChange={handelInputChange} onKeyDown={handelKeyDown}></textarea>
                <div className="absolute bottom-2 right-4 text-gray-400">{charCount}/200</div>
            </div>
            <button className="w-12 h-12 rounded-full text-2xl text-gray-600 bg-gradient-to-l from-[#fceabb] to-[#ba42c0] active:translate-y-[1px]" on onClick={handelTranslate}>
                <i className="fa-solid fa-chevron-down"></i>
            </button>
            <div className="w-full">
                <textarea className="textarea text-slate-400" name="" id="" value={translatedText || ""} readOnly></textarea>
            </div>
        </div>
    );
};
