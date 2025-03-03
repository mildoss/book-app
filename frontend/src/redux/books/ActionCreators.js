import * as a from './ActionTypes'

export const addBook = (newBook) => {
  return {
    type: a.ADD_BOOK,
    payload: newBook
  }
}