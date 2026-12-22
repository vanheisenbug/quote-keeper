export default function createquoteRecord({ mainDb, backupDb } = {}) {
  // TODO - need to check mainDb and backupDb before destructuring

  function getAllQuotes() {
    return structuredClone(mainDb.getItem());
  }

  function trashQuote(id) {
    // call getAllQuotes to retrieve fresh quote record (db)
    const quoteRecord = getAllQuotes();

    // use findIndex to see if the id exists in quote record (db)
    const index = quoteRecord.findIndex((quote) => quote.id === id);

    // If it doesn't exist - throw not found
    if (index === -1) {
      throw new Error(`Quote ID: ${id} not found in record`);
    }

    // if it exists, rehydrate the quote record at index position using quote model
    const hydratedQuote = createQuote(quoteRecord[index]);

    // Apply the changes using the hydrated quote model
    hydratedQuote.setAsTrashed();

    // Overwrite/mutate the original quote from quote record with new quote state
    quoteRecord[index] = hydratedQuote.getState();

    // save the entire quote record
    const isNewQuoteRecordSaved = mainDb.setItem(quoteRecord);

    if (!isNewQuoteRecordSaved) {
      throw new Error(
        `Unable to save changes using mainDB! Something went wrong!`,
      );
    }

    return true;
  }

  function unTrashQuote(id) {
    // call getAllQuotes to retrieve fresh quote record (db)
    const quoteRecord = getAllQuotes();

    // use findIndex to see if the id exists in quote record (db)
    const index = quoteRecord.findIndex((quote) => quote.id === id);

    // If it doesn't exist - throw not found
    if (index === -1) {
      throw new Error(`Quote ID: ${id} not found in record`);
    }

    // if it exists, rehydrate the quote record at index position using quote model
    const hydratedQuote = createQuote(quoteRecord[index]);

    // Apply the changes using the hydrated quote model
    hydratedQuote.setAsNotTrashed();

    // Overwrite/mutate the original quote from quote record with new quote state
    quoteRecord[index] = hydratedQuote.getState();

    // save the entire quote record
    const isNewQuoteRecordSaved = mainDb.setItem(quoteRecord);

    if (!isNewQuoteRecordSaved) {
      throw new Error(
        `Unable to save changes using mainDb! Something went wrong!`,
      );
    }

    return true;
  }

  function deleteAllQuotes() {
    if (!mainDb.removeItem()) {
      throw new Error(
        `Unable to remove all quotes using mainDb! Something went wrong!`,
      );
    }

    // TODO
    console.log("Successfully deleted all quotes");
  }

  return { getAllQuotes, trashQuote, unTrashQuote, deleteAllQuotes };
}
