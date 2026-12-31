export type TimeOfDayCategory = "morning" | "midday" | "afternoon" | "evening" | "night";
export type WeekdayCategory = "monday" | "friday";
export type SeasonalEventCategory = "event_christmas" | "event_new_years_eve" | "event_new_year";
export type GreetingCategory = TimeOfDayCategory | WeekdayCategory | SeasonalEventCategory | "general";

export interface GreetingVariantSet {
    named: readonly string[];
    nameless: readonly string[];
}

export type GreetingLocaleCatalog = Record<GreetingCategory, GreetingVariantSet>;

export type SupportedGreetingLocale = "DE" | "EN" | "BA" | "FR" | "UK" | "pt-BR";

export const greetingTranslations: Record<SupportedGreetingLocale, GreetingLocaleCatalog> = {
    DE: {
        morning: {
            named: ["Guten Morgen, {{user}}!", "Morgen, {{user}}!", "Guten Start in den Tag, {{user}}."],
            nameless: ["Guten Morgen!", "Morgen!", "Einen guten Start in den Tag."]
        },
        midday: {
            named: ["Hallo {{user}}!", "Schönen Mittag, {{user}}.", "Hey {{user}}, gut durch den Vormittag gekommen?"],
            nameless: ["Hallo!", "Schönen Mittag!", "Gut durch den Vormittag gekommen?"]
        },
        afternoon: {
            named: ["Guten Nachmittag, {{user}}!", "Schönen Nachmittag, {{user}}.", "Hallo {{user}}, wie läuft’s?"],
            nameless: ["Guten Nachmittag!", "Schönen Nachmittag!", "Hallo, wie läuft’s heute?"]
        },
        evening: {
            named: ["Guten Abend, {{user}}!", "Schönen Abend, {{user}}.", "Hallo {{user}}, was steht heute Abend an?"],
            nameless: ["Guten Abend!", "Schönen Abend!", "Hallo, was steht heute Abend an?"]
        },
        night: {
            named: ["Hallo {{user}}, was steht noch an?"],
            nameless: ["Hallo, was steht noch an?"]
        },
        monday: {
            named: ["Guten Start in die Woche, {{user}}!", "Auf eine gute Woche, {{user}}."],
            nameless: ["Guten Start in die Woche!", "Auf eine gute Woche!"]
        },
        friday: {
            named: ["Schönen Freitag, {{user}}!", "Endspurt ins Wochenende, {{user}}!"],
            nameless: ["Schönen Freitag!", "Endspurt ins Wochenende!"]
        },
        event_christmas: {
            named: ["Schöne Feiertage, {{user}}!", "Ruhige Festtage, {{user}}!", "Gemütliche Winterzeit, {{user}}."],
            nameless: ["Schöne Feiertage!", "Ruhige Festtage!", "Gemütliche Winterzeit!"]
        },
        event_new_years_eve: {
            named: ["Guten Rutsch, {{user}}!", "Ruhige Tage zum Jahresende, {{user}}.", "Fast geschafft für dieses Jahr, {{user}}!"],
            nameless: ["Guten Rutsch!", "Ruhige Tage zum Jahresende.", "Fast geschafft für dieses Jahr!"]
        },
        event_new_year: {
            named: ["Frohes neues Jahr, {{user}}!", "Gutes Neues, {{user}}!", "Willkommen im neuen Jahr, {{user}}!"],
            nameless: ["Frohes neues Jahr!", "Gutes Neues!", "Willkommen im neuen Jahr!"]
        },
        general: {
            named: [
                "Hallo {{user}}, was hast du heute vor?",
                "Schön, dass du da bist, {{user}}.",
                "Was tüfteln wir heute?",
                "Womit legen wir los, {{user}}?",
                "Lass uns anfangen!",
                "Wie kann ich dir helfen, {{user}}?",
                "Was möchtest du wissen?"
            ],
            nameless: [
                "Was hast du heute vor?",
                "Schön, dass du da bist.",
                "Was tüfteln wir heute?",
                "Womit legen wir los?",
                "Lass uns anfangen!",
                "Wie kann ich dir helfen?",
                "Was möchtest du wissen?"
            ]
        }
    },
    EN: {
        morning: {
            named: ["Good morning, {{user}}!", "Morning, {{user}}!", "Have a great start to the day, {{user}}."],
            nameless: ["Good morning!", "Morning!", "Have a great start to the day."]
        },
        midday: {
            named: ["Hi {{user}}!", "Good midday, {{user}}.", "Hey {{user}}, hope your day is going well!"],
            nameless: ["Hi!", "Good midday!", "Hope your day is going well!"]
        },
        afternoon: {
            named: ["Good afternoon, {{user}}!", "Have a nice afternoon, {{user}}.", "Hi {{user}}, how is it going?"],
            nameless: ["Good afternoon!", "Have a nice afternoon!", "Hi, how is it going today?"]
        },
        evening: {
            named: ["Good evening, {{user}}!", "Have a nice evening, {{user}}.", "Hi {{user}}, what’s on this evening?"],
            nameless: ["Good evening!", "Have a nice evening!", "Hi, what’s on this evening?"]
        },
        night: {
            named: ["Hi {{user}}, what’s still on your list?"],
            nameless: ["Hi, what’s still on your list?"]
        },
        monday: {
            named: ["Have a great start to the week, {{user}}!", "Here’s to a good week, {{user}}."],
            nameless: ["Have a great start to the week!", "Here’s to a good week!"]
        },
        friday: {
            named: ["Happy Friday, {{user}}!", "Almost the weekend, {{user}}!"],
            nameless: ["Happy Friday!", "Almost the weekend!"]
        },
        event_christmas: {
            named: ["Happy holidays, {{user}}!", "Wishing you peaceful holidays, {{user}}!", "Cozy winter season, {{user}}."],
            nameless: ["Happy holidays!", "Wishing you peaceful holidays!", "Cozy winter season!"]
        },
        event_new_years_eve: {
            named: ["All the best for the new year, {{user}}!", "Wishing you calm year-end days, {{user}}.", "Almost a wrap on this year, {{user}}!"],
            nameless: ["All the best for the new year!", "Wishing you calm year-end days.", "Almost a wrap on this year!"]
        },
        event_new_year: {
            named: ["Happy New Year, {{user}}!", "Wishing you a great new year, {{user}}!", "Welcome to the new year, {{user}}!"],
            nameless: ["Happy New Year!", "Wishing you a great new year!", "Welcome to the new year!"]
        },
        general: {
            named: [
                "Hello {{user}}, what are you working on today?",
                "Good to see you, {{user}}.",
                "What are we tinkering on today?",
                "What shall we kick off with, {{user}}?",
                "Let’s get started!",
                "How can I help you, {{user}}?",
                "What would you like to know?"
            ],
            nameless: [
                "What are you working on today?",
                "Good to see you.",
                "What are we tinkering on today?",
                "What shall we kick off with?",
                "Let’s get started!",
                "How can I help you?",
                "What would you like to know?"
            ]
        }
    },
    BA: {
        morning: {
            named: ["Guadn Morgn, {{user}}!", "Morgn, {{user}}!", "An guadn Start in’ Dog, {{user}}."],
            nameless: ["Guadn Morgn!", "Morgn!", "An guadn Start in’ Dog."]
        },
        midday: {
            named: ["Servus {{user}}!", "Scheena Mittog, {{user}}.", "Griaß di, {{user}}!"],
            nameless: ["Servus!", "Scheena Mittog!", "Griaß di!"]
        },
        afternoon: {
            named: ["Scheena Nachmittog, {{user}}!", "Servus {{user}}, wia lafft’s?", "Griaß di am Nachmittog, {{user}}."],
            nameless: ["Scheena Nachmittog!", "Servus, wia lafft’s heit?", "Griaß di am Nachmittog!"]
        },
        evening: {
            named: ["Guadn Omd, {{user}}!", "Scheena Omd, {{user}}.", "Servus {{user}}, wos steht heit Omd o?"],
            nameless: ["Guadn Omd!", "Scheena Omd!", "Servus, wos steht heit Omd o?"]
        },
        night: {
            named: ["Servus {{user}}, wos steht no o?"],
            nameless: ["Servus, wos steht no o?"]
        },
        monday: {
            named: ["An guadn Start in d’Woch, {{user}}!", "Auf a guade Woch, {{user}}."],
            nameless: ["An guadn Start in d’Woch!", "Auf a guade Woch!"]
        },
        friday: {
            named: ["Scheena Freidog, {{user}}!", "Endlich Freidog, {{user}}!"],
            nameless: ["Scheena Freidog!", "Endlich Freidog!"]
        },
        event_christmas: {
            named: ["Scheene Feiadog, {{user}}!", "A staade Zeit, {{user}}!", "Gmiatliche Winterzeit, {{user}}."],
            nameless: ["Scheene Feiadog!", "A staade Zeit!", "Gmiatliche Winterzeit!"]
        },
        event_new_years_eve: {
            named: ["An guadn Rutsch, {{user}}!", "Ruhige Dog zum Joaresend, {{user}}.", "Fast gschafft für des Joar, {{user}}!"],
            nameless: ["An guadn Rutsch!", "Ruhige Dog zum Joaresend.", "Fast gschafft für des Joar!"]
        },
        event_new_year: {
            named: ["A guads neis Joar, {{user}}!", "Guads Neis, {{user}}!", "Servus im neien Joar, {{user}}!"],
            nameless: ["A guads neis Joar!", "Guads Neis!", "Servus im neien Joar!"]
        },
        general: {
            named: [
                "Servus {{user}}, wos host heit vor?",
                "Schee, dass’d do bist, {{user}}.",
                "Wos tüftln ma heit?",
                "Womit leg ma los, {{user}}?",
                "Pack ma’s o!",
                "Wia ko i da heifa, {{user}}?",
                "Wos mechst wissen?"
            ],
            nameless: [
                "Wos host heit vor?",
                "Schee, dass’d do bist.",
                "Wos tüftln ma heit?",
                "Womit leg ma los?",
                "Pack ma’s o!",
                "Wia ko i da heifa?",
                "Wos mechst wissen?"
            ]
        }
    },
    FR: {
        morning: {
            named: ["Bonjour {{user}} !", "Bon matin, {{user}} !", "Bon début de journée, {{user}}."],
            nameless: ["Bonjour !", "Bon matin !", "Bon début de journée."]
        },
        midday: {
            named: ["Salut {{user}} !", "Bon midi, {{user}}.", "Bonjour {{user}}, belle journée !"],
            nameless: ["Salut !", "Bon midi !", "Belle journée !"]
        },
        afternoon: {
            named: ["Bon après-midi, {{user}} !", "Bel après-midi, {{user}}.", "Bonjour {{user}}, comment ça va ?"],
            nameless: ["Bon après-midi !", "Bel après-midi !", "Bonjour, comment ça va ?"]
        },
        evening: {
            named: ["Bonsoir {{user}} !", "Bonne soirée, {{user}}.", "Que puis-je faire pour vous ce soir, {{user}} ?"],
            nameless: ["Bonsoir !", "Bonne soirée !", "Que puis-je faire pour vous ce soir ?"]
        },
        night: {
            named: ["Bonsoir {{user}}, que reste-t-il à faire ?"],
            nameless: ["Bonsoir, que reste-t-il à faire ?"]
        },
        monday: {
            named: ["Bon début de semaine, {{user}} !", "Excellente semaine, {{user}}."],
            nameless: ["Bon début de semaine !", "Excellente semaine !"]
        },
        friday: {
            named: ["Bon vendredi, {{user}} !", "Bientôt le week-end, {{user}} !"],
            nameless: ["Bon vendredi !", "Bientôt le week-end !"]
        },
        event_christmas: {
            named: ["Bonnes fêtes, {{user}} !", "Belles et paisibles fêtes, {{user}} !", "Douce période hivernale, {{user}}."],
            nameless: ["Bonnes fêtes !", "Belles et paisibles fêtes !", "Douce période hivernale !"]
        },
        event_new_years_eve: {
            named: ["Bientôt la nouvelle année, {{user}} !", "Paisible fin d’année, {{user}}.", "Dernière ligne droite de l’année, {{user}} !"],
            nameless: ["Bientôt la nouvelle année !", "Paisible fin d’année.", "Dernière ligne droite de l’année !"]
        },
        event_new_year: {
            named: ["Bonne année, {{user}} !", "Meilleurs vœux, {{user}} !", "Bienvenue dans la nouvelle année, {{user}} !"],
            nameless: ["Bonne année !", "Meilleurs vœux !", "Bienvenue dans la nouvelle année !"]
        },
        general: {
            named: [
                "Bonjour {{user}}, que prévoyez-vous aujourd’hui ?",
                "Ravi de vous retrouver, {{user}}.",
                "Sur quoi bricolons-nous aujourd’hui ?",
                "Par quoi on démarre, {{user}} ?",
                "C’est parti !",
                "Comment puis-je vous aider, {{user}} ?",
                "Que souhaitez-vous savoir ?"
            ],
            nameless: [
                "Que prévoyez-vous aujourd’hui ?",
                "Ravi de vous retrouver.",
                "Sur quoi bricolons-nous aujourd’hui ?",
                "Par quoi on démarre ?",
                "C’est parti !",
                "Comment puis-je vous aider ?",
                "Que souhaitez-vous savoir ?"
            ]
        }
    },
    UK: {
        morning: {
            named: ["Доброго ранку, {{user}}!", "Ранок, {{user}}!", "Гарного початку дня, {{user}}."],
            nameless: ["Доброго ранку!", "Ранок!", "Гарного початку дня."]
        },
        midday: {
            named: ["Вітаю, {{user}}!", "Доброго дня, {{user}}.", "Сподіваюся, ваш день минає добре, {{user}}!"],
            nameless: ["Вітаю!", "Доброго дня!", "Сподіваюся, ваш день минає добре!"]
        },
        afternoon: {
            named: ["Доброго дня, {{user}}!", "Гарного дня, {{user}}.", "Вітаю, {{user}}, як ваші справи?"],
            nameless: ["Доброго дня!", "Гарного дня!", "Вітаю, як ваші справи сьогодні?"]
        },
        evening: {
            named: ["Доброго вечора, {{user}}!", "Гарного вечора, {{user}}.", "Чим можу допомогти цього вечора, {{user}}?"],
            nameless: ["Доброго вечора!", "Гарного вечора!", "Чим можу допомогти цього вечора?"]
        },
        night: {
            named: ["Вітаю, {{user}}! Що ще заплановано?"],
            nameless: ["Вітаю! Що ще заплановано?"]
        },
        monday: {
            named: ["Вдалого початку тижня, {{user}}!", "Гарного тижня, {{user}}."],
            nameless: ["Вдалого початку тижня!", "Гарного тижня!"]
        },
        friday: {
            named: ["Гарної п’ятниці, {{user}}!", "Скоро вихідні, {{user}}!"],
            nameless: ["Гарної п’ятниці!", "Скоро вихідні!"]
        },
        event_christmas: {
            named: ["Гарних свят, {{user}}!", "Спокійних святкових днів, {{user}}!", "Затишної зимової пори, {{user}}."],
            nameless: ["Гарних свят!", "Спокійних святкових днів!", "Затишної зимової пори!"]
        },
        event_new_years_eve: {
            named: ["З прийдешнім Новим роком, {{user}}!", "Спокійного завершення року, {{user}}.", "Рік майже добігає кінця, {{user}}!"],
            nameless: ["З прийдешнім Новим роком!", "Спокійного завершення року.", "Рік майже добігає кінця!"]
        },
        event_new_year: {
            named: ["З Новим роком, {{user}}!", "Щасливого Нового року, {{user}}!", "Вітаю в новому році, {{user}}!"],
            nameless: ["З Новим роком!", "Щасливого Нового року!", "Вітаю в новому році!"]
        },
        general: {
            named: [
                "Вітаю, {{user}}! Над чим попрацюємо сьогодні?",
                "Раді вас бачити, {{user}}.",
                "Що майструємо сьогодні?",
                "З чого почнемо, {{user}}?",
                "Починаймо!",
                "Чим можу допомогти, {{user}}?",
                "Що ви хочете дізнатися?"
            ],
            nameless: [
                "Над чим попрацюємо сьогодні?",
                "Раді вас бачити.",
                "Що майструємо сьогодні?",
                "З чого почнемо?",
                "Починаймо!",
                "Чим можу допомогти?",
                "Що ви хочете дізнатися?"
            ]
        }
    },
    "pt-BR": {
        morning: {
            named: ["Bom dia, {{user}}!", "Bom dia, {{user}}.", "Que o seu dia comece bem, {{user}}."],
            nameless: ["Bom dia!", "Bom dia.", "Que o dia comece bem."]
        },
        midday: {
            named: ["Olá, {{user}}!", "Bom meio-dia, {{user}}.", "Oi, {{user}}, espero que o dia esteja indo bem."],
            nameless: ["Olá!", "Bom meio-dia!", "Espero que o dia esteja indo bem."]
        },
        afternoon: {
            named: ["Boa tarde, {{user}}!", "Tenha uma boa tarde, {{user}}.", "Oi, {{user}}, como estão as coisas?"],
            nameless: ["Boa tarde!", "Tenha uma boa tarde!", "Oi, como está o dia?"]
        },
        evening: {
            named: ["Boa noite, {{user}}!", "Tenha uma boa noite, {{user}}.", "Oi, {{user}}, o que ainda falta hoje?"],
            nameless: ["Boa noite!", "Tenha uma boa noite!", "Oi, o que ainda falta hoje?"]
        },
        night: {
            named: ["Oi, {{user}}, o que ainda está na sua lista?"],
            nameless: ["Oi, o que ainda está na sua lista?"]
        },
        monday: {
            named: ["Ótimo começo de semana, {{user}}!", "Que seja uma boa semana, {{user}}."],
            nameless: ["Ótimo começo de semana!", "Que seja uma boa semana!"]
        },
        friday: {
            named: ["Boa sexta-feira, {{user}}!", "O fim de semana está chegando, {{user}}!"],
            nameless: ["Boa sexta-feira!", "O fim de semana está chegando!"]
        },
        event_christmas: {
            named: ["Boas festas, {{user}}!", "Desejo festas tranquilas, {{user}}.", "Um fim de ano acolhedor, {{user}}."],
            nameless: ["Boas festas!", "Desejo festas tranquilas!", "Um fim de ano acolhedor!"]
        },
        event_new_years_eve: {
            named: ["Tudo de bom no ano novo, {{user}}!", "Desejo dias calmos de fim de ano, {{user}}.", "O ano está quase terminando, {{user}}!"],
            nameless: ["Tudo de bom no ano novo!", "Desejo dias calmos de fim de ano.", "O ano está quase terminando!"]
        },
        event_new_year: {
            named: ["Feliz Ano Novo, {{user}}!", "Desejo um ótimo ano novo, {{user}}!", "Bem-vindo ao novo ano, {{user}}!"],
            nameless: ["Feliz Ano Novo!", "Desejo um ótimo ano novo!", "Bem-vindo ao novo ano!"]
        },
        general: {
            named: [
                "Olá, {{user}}, no que você está trabalhando hoje?",
                "Que bom ver você, {{user}}.",
                "No que vamos trabalhar hoje?",
                "Por onde começamos, {{user}}?",
                "Vamos começar!",
                "Como posso ajudar, {{user}}?",
                "O que você gostaria de saber?"
            ],
            nameless: [
                "No que você está trabalhando hoje?",
                "Que bom ver você.",
                "No que vamos trabalhar hoje?",
                "Por onde começamos?",
                "Vamos começar!",
                "Como posso ajudar?",
                "O que você gostaria de saber?"
            ]
        }
    }
};
