  const rtfToPlainText = (rtf: string) => {
    // Eliminar las etiquetas RTF
    const text = rtf
      .replace(/\\[a-z]+[0-9]*\b|\\'[0-9a-z]{2}/g, '')
      .replace(/[\{\}\*\\]/g, '')
      .replace(/\n|\r/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return text;
  };

  export default rtfToPlainText