export interface Document {
  id: string;
  title: string;
  description: string;
  tags: string[];
  date: string;
  pdfUrl: string;
}

export interface SearchCriteria {
  searchType: 'tag1' | 'tag2' | 'tag3' | 'id';
  searchValue: string;
}