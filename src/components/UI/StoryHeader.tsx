import React from 'react'

import './StoryHeader.scss'

interface Props {
  children?: React.ReactNode
}

export const StoryHeader: React.FC<Props> = ({ children }) => (
  <div className="story-header__wrapper">
    <div className="story-header__header">{children}</div>
  </div>
)
