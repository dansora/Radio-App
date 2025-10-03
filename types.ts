
export interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  category: 'politică' | 'sport' | 'vreme' | 'tech';
  link: string;
  imageUrl: string;
}

export interface PollOption {
  id: number;
  text: string;
  votes: number;
}

export interface Poll {
  id: number;
  question: string;
  options: PollOption[];
}
