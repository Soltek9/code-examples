# pho-api

A frontend REST API module for React.js (v.16, pre-hooks era) designed to simplify interaction with backend APIs, manage component state, and integrate with Redux store.

## Overview

`pho-api` is a utility module created to streamline the process of making HTTP requests from a React application to a backend REST API. It handles the entire lifecycle of an API call — sending the request, processing the response (success or failure), and automatically updating both component state and Redux store.

It was developed for use with React.js 16 and Redux, before the widespread adoption of React Hooks, and follows a pattern of dispatching special promise-based actions to middleware for side-effect handling.

## Features

- **Declarative API Calls**: Define GET, POST, PUT, DELETE operations easily.
- **Lifecycle Hooks**: Register callbacks for different stages of a request (`onStart`, `onSuccess`, `onFailure`, `onFinish`).
- **State Management**: Automatically updates component state and Redux store based on request outcome.
- **Error Handling**: Centralized error handling via `onFailure` callbacks.
- **Integration with Redux**: Works seamlessly with Redux middleware and reducers.

## Installation and Setup

This module assumes you are using Redux and have `axios` installed:

```bash
npm install axios
```

Ensure your Redux store applies the `pho-api` middleware (implied by an app architecture).

## Usage Examples

### Example 1: Using `modules.api.get`

```javascript
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { modules } from '../pho-api';

const { get } = modules.api;

class ExBut extends Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
    this.onClick = this.onClick.bind(this);
  }

  componentWillMount() {
    const { dispatch } = this.props;

    dispatch(
      get({
        location: '/api/currency-list',
        params: {
          onStart: (initialPayload) => console.log('Request started', initialPayload),
          onSuccess: (result) => console.log('Success:', result),
          onFailure: (error) => console.log('Error:', error),
          onFinish: (hasSucceeded) => console.log('Request finished')
        }
      })
    );
  }

  onClick() {
    const { dispatch } = this.props;

    dispatch(
      get({
        location: '/api/bunits-list',
        params: {
          initialData: {},
          onSuccess: (result) => {
            this.setState(prev => ({
              data: result.data,
              clicked: !prev.clicked
            }));
          }
        }
      })
    );
  }

  render() {
    const { response } = this.props;
    const { data = {} } = response;
    const statusText = data.status ? `${data.status} ${data.statusText}` : 'empty';
    const elementsCount = data.data && data.data.list ? data.data.list.length : 0;

    return <button onClick={this.onClick}>Test API {statusText} {elementsCount}</button>;
  }
}

const mapStateToProps = (state) => ({
  response: state.apiReducer
});

export default connect(mapStateToProps)(ExBut);
```

### Example 2: Using Bound Action Creators

```javascript
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import * as apiActions from '../pho-api/modules/api';

class ExBut2 extends Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
    this.onClick = this.onClick.bind(this);
  }

  componentWillMount() {
    const { dispatch } = this.props;

    dispatch.get({
      location: '/api/currency-list',
      params: {
        onStart: (initialPayload) => console.log('Request started', initialPayload),
        onSuccess: (result) => console.log('Loaded currency list:', result),
        onFailure: (error) => console.log('Error:', error),
        onFinish: (hasSucceeded) => console.log('Request finished')
      }
    });
  }

  onClick() {
    const { dispatch } = this.props;

    dispatch.get({
      location: '/api/bunits-list',
      params: {
        initialData: {},
        onSuccess: (result) => {
          this.setState(prev => ({
            data: result.data,
            clicked: !prev.clicked
          }));
        }
      }
    });
  }

  render() {
    const { response } = this.props;
    const { data = {} } = response;
    const statusText = data.status ? `${data.status} ${data.statusText}` : 'empty';
    const elementsCount = data.data && data.data.list ? data.data.list.length : 0;

    return <button onClick={this.onClick}>Test API 2 {statusText} {elementsCount}</button>;
  }
}

const mapStateToProps = (state) => ({
  response: state.apiReducer
});

const mapDispatchToProps = (dispatch) => ({
  dispatch: bindActionCreators(apiActions, dispatch)
});

export default connect(mapStateToProps, mapDispatchToProps)(ExBut2);
```

## Key Components

- `createAction` — Creates a Redux action with embedded promise (via axios) and lifecycle callbacks.
- `createHandler` — Reducer logic that updates state during different phases of the request.
- `handle` — Utility function to manage state transitions based on action lifecycle.
- Middleware (implied) — Intercepts promise actions and dispatches start/success/failure actions.

## Notes

- This module relies on a middleware system (not included, implied by an app architecture) to handle the promise chain.
- It uses `axios` for HTTP requests.
- Designed for class components and Redux; adaptation to modern React with Hooks would require refactoring.
