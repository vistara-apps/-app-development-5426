import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const aiService = {
  async generateOutline(topic, essayType = 'argumentative') {
    try {
      const prompt = `Create a comprehensive essay outline for the topic: "${topic}". 
      
      Essay type: ${essayType}
      
      Please provide:
      1. A compelling thesis statement
      2. 3-5 main body paragraphs with:
         - Topic sentence
         - Key points to cover
         - Supporting evidence suggestions
      3. Introduction and conclusion structure
      
      Format as a structured JSON with clear sections.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert academic writing assistant. Provide clear, well-structured essay outlines that help students organize their thoughts effectively.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('Error generating outline:', error)
      return this.getFallbackOutline(topic)
    }
  },

  async generateParagraph(outlinePoint, context = '') {
    try {
      const prompt = `Write a well-structured academic paragraph based on this outline point: "${outlinePoint}"
      
      ${context ? `Additional context: ${context}` : ''}
      
      Requirements:
      - Start with a clear topic sentence
      - Include 3-4 supporting sentences with evidence or examples
      - End with a transition or concluding sentence
      - Maintain formal academic tone
      - Approximately 100-150 words`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert academic writer. Create well-structured, coherent paragraphs that support essay arguments effectively.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.6,
        max_tokens: 300
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('Error generating paragraph:', error)
      return `This paragraph will discuss ${outlinePoint}. [AI generation temporarily unavailable - please edit this placeholder text]`
    }
  },

  async checkGrammar(text) {
    try {
      const prompt = `Review the following text for grammar, style, and clarity issues. Provide specific suggestions for improvement:

      "${text}"
      
      Please identify:
      1. Grammar errors
      2. Awkward phrasing
      3. Style improvements for academic writing
      4. Clarity enhancements
      
      Format your response as actionable suggestions.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a professional editor specializing in academic writing. Provide constructive, specific feedback to improve writing quality.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('Error checking grammar:', error)
      return 'Grammar check temporarily unavailable. Please review your text manually.'
    }
  },

  async paraphraseText(text, style = 'academic') {
    try {
      const prompt = `Paraphrase the following text while maintaining its meaning and improving clarity. Use ${style} style:

      "${text}"
      
      Requirements:
      - Maintain original meaning
      - Improve sentence structure
      - Use varied vocabulary
      - Ensure originality while preserving key concepts`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert writing assistant. Paraphrase text to improve clarity and originality while preserving meaning.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 400
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('Error paraphrasing text:', error)
      return text
    }
  },

  getFallbackOutline(topic) {
    return `Essay Outline for: ${topic}

I. Introduction
   - Hook: Engaging opening statement
   - Background: Brief context about ${topic}
   - Thesis: Your main argument about ${topic}

II. Body Paragraph 1
   - Topic: First main point supporting your thesis
   - Evidence: Research, examples, or data
   - Analysis: How this supports your argument

III. Body Paragraph 2
   - Topic: Second main point supporting your thesis
   - Evidence: Additional research or examples
   - Analysis: Connection to your overall argument

IV. Body Paragraph 3
   - Topic: Third main point or counterargument
   - Evidence: Supporting details
   - Analysis: Strengthen your position

V. Conclusion
   - Restate thesis in new words
   - Summarize main points
   - Call to action or broader implications`
  }
}