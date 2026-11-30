export type LessonBlock =
| { type: "paragraph"; text: string }
| { type: "list"; items: string[] }
| { type: "callout"; title: string; text: string }
| { type: "formula"; label: string; formula: string; note?: string }
| { type: "image"; src: string; alt: string; caption: string };

export type LessonQuiz = {
question: string;
options: string[];
correctIndex: number;
explanation: string;
};

export type LearnLesson = {
id: string;
title: string;
duration: string;
summary: string;
blocks: LessonBlock[];
keyTakeaway: string;
quiz?: LessonQuiz;
};

export type LearnModule = {
id: string;
code: string;
title: string;
description: string;
lessons: LearnLesson[];
};

export type LearnTrack = {
id: string;
title: string;
badge: "Beta" | "In Development";
description: string;
modules: LearnModule[];
};
