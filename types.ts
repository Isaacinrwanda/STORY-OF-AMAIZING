export interface StoryPart {
  text: string;
  imageUrl: string;
}

export interface Story {
  id: string;
  title: string;
  parts: StoryPart[];
  language: string;
}
