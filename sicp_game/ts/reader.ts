export interface Translation {
  chapters: Record<string, string>;
  exercises: Record<string, string>;
  figures: Record<string, string>;
}
export function chineseText(data: Translation, id: string, exercise: boolean, escape: (v: string) => string) {
  const text = (exercise ? data.exercises : data.chapters)[id];
  return escape(text).replace(
    /\[\[(images\/\d+\.jpg)\]\]/g,
    (_, name: string) =>
      '<img src="data:image/jpeg;base64,' + data.figures[name] + '" loading="lazy" alt="' + name + '">',
  );
}
