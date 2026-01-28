'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface NewsArticle {
  title: string
  description: string
  url: string
  publishedAt: string
  source: {
    name: string
  }
}

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(false)
  const [news, setNews] = useState<NewsArticle[]>([])
  const [summary, setSummary] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [error, setError] = useState('')

  const searchNews = async () => {
    if (!keyword.trim()) {
      setError('키워드를 입력해주세요.')
      return
    }

    setLoading(true)
    setError('')
    setNews([])
    setSummary('')
    setMessages([])

    try {
      // 뉴스 검색
      const newsResponse = await fetch(`/api/news?keyword=${encodeURIComponent(keyword)}`)
      if (!newsResponse.ok) {
        throw new Error('뉴스 검색에 실패했습니다.')
      }
      const newsData = await newsResponse.json()
      setNews(newsData.articles || [])

      // 뉴스 요약
      if (newsData.articles && newsData.articles.length > 0) {
        const summaryResponse = await fetch('/api/summarize', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ articles: newsData.articles }),
        })
        if (summaryResponse.ok) {
          const summaryData = await summaryResponse.json()
          setSummary(summaryData.summary)
          
          // 초기 환영 메시지 추가
          setMessages([{
            role: 'assistant',
            content: `안녕하세요! "${keyword}"에 대한 뉴스를 검색했습니다. ${newsData.articles.length}개의 뉴스를 찾았습니다. 뉴스에 대해 궁금한 점이 있으시면 물어보세요!`
          }])
        }
      }
    } catch (err: any) {
      setError(err.message || '오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const sendMessage = async () => {
    if (!chatInput.trim() || !news.length) return

    const userMessage: Message = {
      role: 'user',
      content: chatInput,
    }
    setMessages(prev => [...prev, userMessage])
    setChatInput('')
    setChatLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          articles: news,
          keyword,
        }),
      })

      if (!response.ok) {
        throw new Error('챗봇 응답에 실패했습니다.')
      }

      const data = await response.json()
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
      }])
    } catch (err: any) {
      setError(err.message || '채팅 중 오류가 발생했습니다.')
    } finally {
      setChatLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>📰 뉴스 챗봇</h1>
        <p style={{ color: '#666', marginTop: '8px', marginBottom: '20px' }}>
          키워드를 입력하면 관련 뉴스를 검색하고, 요약하며, 대화할 수 있습니다.
        </p>

        <div className={styles.inputGroup}>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && searchNews()}
            placeholder="검색할 키워드를 입력하세요 (예: 인공지능, 기술, 경제)"
            disabled={loading}
          />
          <button
            className={styles.btnPrimary}
            onClick={searchNews}
            disabled={loading}
          >
            {loading ? '검색 중...' : '뉴스 검색'}
          </button>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        {loading && (
          <div className={styles.loading}>
            <p>뉴스를 검색하고 요약하는 중...</p>
          </div>
        )}

        {summary && (
          <div className={styles.summarySection}>
            <h2>📋 뉴스 요약</h2>
            <p>{summary}</p>
          </div>
        )}

        {news.length > 0 && (
          <>
            <div className={styles.newsList}>
              <h2 style={{ marginBottom: '16px', color: '#333' }}>
                📰 검색된 뉴스 ({news.length}개)
              </h2>
              {news.map((article, index) => (
                <div key={index} className={styles.newsItem}>
                  <h3>{article.title}</h3>
                  {article.description && (
                    <p>{article.description}</p>
                  )}
                  <div className={styles.newsMeta}>
                    {article.source?.name && <span>출처: {article.source.name}</span>}
                    {article.publishedAt && (
                      <span>
                        {new Date(article.publishedAt).toLocaleDateString('ko-KR')}
                      </span>
                    )}
                  </div>
                  {article.url && (
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      원문 보기 →
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.card} style={{ marginTop: '20px' }}>
              <h2 style={{ marginBottom: '16px', color: '#333' }}>💬 뉴스에 대해 대화하기</h2>
              <div className={styles.chatContainer}>
                <div className={styles.chatMessages}>
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`${styles.message} ${styles[msg.role]}`}
                    >
                      {msg.content}
                    </div>
                  ))}
                  {chatLoading && (
                    <div className={`${styles.message} ${styles.assistant}`}>
                      답변을 생성하는 중...
                    </div>
                  )}
                </div>
                <div className={styles.chatInputGroup}>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="뉴스에 대해 질문하세요..."
                    disabled={chatLoading}
                  />
                  <button onClick={sendMessage} disabled={chatLoading}>
                    전송
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
