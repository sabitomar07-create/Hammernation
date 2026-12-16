'use client';
import { Component } from 'react';

/** If WebGL or an asset fails, show the still photograph in place of the canvas. */
export default class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError?.(); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
