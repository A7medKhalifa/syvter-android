interface userState {
  Reels: any;
  ReelsNumbers: any;
  ReelComments: any;
  Page: number;
  CoumentsPage: number;
  Message: string;
  hasError: boolean;
}

export const initialState: userState = {
  Reels: [],
  ReelsNumbers: {
    comments_count: 0,
    likes_count: 0,
    shares_count: 0,
    liked: false,
    shared: false,
  },
  ReelComments: [],
  Page: 0,
  CoumentsPage: 0,
  Message: '',
  hasError: false,
};
