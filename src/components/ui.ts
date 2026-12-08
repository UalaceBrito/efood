import styled from 'styled-components'
import { colors, breakpoints } from '../styles/global'

export const Container = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: ${breakpoints.tablet}) {
    padding: 0 16px;
  }
`

export const Button = styled.button`
  background-color: ${colors.accent};
  color: ${colors.peach};
  font-size: 14px;
  font-weight: 700;
  padding: 4px 6px;
`

export const Logo = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border: 2px solid ${colors.accent};
  font-size: 40px;
  font-weight: 900;
  letter-spacing: -2px;
  line-height: 1;
  color: ${colors.accent};
  white-space: nowrap;

  &::after {
    content: '';
    display: block;
    flex: none;
    width: 24px;
    height: 32px;
    margin-left: 4px;
    background: url('/efood-utensils.svg') center / contain no-repeat;
  }

  @media (max-width: ${breakpoints.mobile}) {
    padding: 2px 4px;
    font-size: 28px;
    letter-spacing: -1px;

    &::after {
      width: 18px;
      height: 24px;
      margin-left: 2px;
    }
  }
`
