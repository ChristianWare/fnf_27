"use client";

// Keeps one component's trouble to itself: if it can't be drawn on
// /components, its own box says so and the rest of the page carries on.

import { Component, type ReactNode } from "react";

export default class Boundary extends Component<
  { children: ReactNode; className?: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <p className={this.props.className}>
          This one couldn&apos;t be drawn here. It may need something only its
          own page gives it.
        </p>
      );
    }
    return this.props.children;
  }
}
