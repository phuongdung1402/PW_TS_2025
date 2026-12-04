


function cleanHeaderText(text: string): string {
    const parts = text.split(' ')
    const words = parts.filter(word => word !== '')
    return words.join(' ')
}

