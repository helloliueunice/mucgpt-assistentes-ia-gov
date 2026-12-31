import { describe, expect, it } from "vitest";
import i18n from "./i18n";
import { DEFAULTLANG } from "./components/LanguageSelector/LanguageContextProvider";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

function collectLeafPaths(value: JsonValue, prefix = ""): string[] {
    if (Array.isArray(value)) {
        return value.flatMap((item, index) => collectLeafPaths(item, `${prefix}[${index}]`));
    }
    if (value && typeof value === "object") {
        return Object.entries(value).flatMap(([key, child]) => collectLeafPaths(child, prefix ? `${prefix}.${key}` : key));
    }
    return prefix ? [prefix] : [];
}

function collectPlaceholders(value: JsonValue, prefix = "", into: Record<string, string[]> = {}): Record<string, string[]> {
    if (Array.isArray(value)) {
        value.forEach((item, index) => collectPlaceholders(item, `${prefix}[${index}]`, into));
        return into;
    }
    if (value && typeof value === "object") {
        Object.entries(value).forEach(([key, child]) => collectPlaceholders(child, prefix ? `${prefix}.${key}` : key, into));
        return into;
    }
    if (typeof value === "string" && prefix) {
        into[prefix] = [...value.matchAll(/\{\{[^}]+\}\}/g)].map(match => match[0]).sort();
    }
    return into;
}

describe("pt-BR i18n integrity", () => {
    const en = i18n.getResourceBundle("EN", "translation") as JsonValue;
    const de = i18n.getResourceBundle("DE", "translation") as JsonValue;
    const pt = i18n.getResourceBundle("pt-BR", "translation") as JsonValue;

    it("uses pt-BR as the default UI language", () => {
        expect(DEFAULTLANG).toBe("pt-BR");
        expect(i18n.options.fallbackLng).toEqual(["pt-BR"]);
        expect(i18n.language).toBe("pt-BR");
    });

    it("contains every English and German translation key", () => {
        const ptKeys = new Set(collectLeafPaths(pt));
        const referenceKeys = new Set([...collectLeafPaths(en), ...collectLeafPaths(de)]);
        const missing = [...referenceKeys].filter(key => !ptKeys.has(key)).sort();
        expect(missing).toEqual([]);
    });

    it("keeps interpolation placeholders aligned with English", () => {
        const enPlaceholders = collectPlaceholders(en);
        const ptPlaceholders = collectPlaceholders(pt);
        const mismatches = Object.keys(enPlaceholders).filter(key => JSON.stringify(enPlaceholders[key]) !== JSON.stringify(ptPlaceholders[key] ?? []));
        expect(mismatches).toEqual([]);
    });

    it("exposes Portuguese labels for core navigation", () => {
        expect(i18n.t("app_sidebar.home", { lng: "pt-BR" })).toBe("Início");
        expect(i18n.t("app_sidebar.assistants", { lng: "pt-BR" })).toBe("Assistentes");
        expect(i18n.t("header.create_assistant", { lng: "pt-BR" })).toBe("Criar assistente");
        expect(i18n.t("common.language_names.pt-BR", { lng: "pt-BR" })).toBe("Português (Brasil)");
    });
});
