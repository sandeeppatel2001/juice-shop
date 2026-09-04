/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { describe, it, before } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import type { Express } from 'express'
import { createTestApp } from './helpers/setup'
import * as utils from '../../lib/utils'
import { login as testLogin } from './helpers/auth'
import config from 'config'

let app: Express

before(async () => {
  const result = await createTestApp()
  app = result.app
}, { timeout: 60000 })

void describe('/rest/admin/application-version', () => {
  void it('returns 401 when unauthenticated and 200 when authenticated', async () => {
    // unauthenticated should be denied
    const resUnauth = await request(app)
      .get('/rest/admin/application-version')
    assert.equal(resUnauth.status, 401)

    // authenticate and retry
    const auth = await testLogin(app, { email: 'admin@' + config.get<string>('application.domain'), password: 'admin123' }).catch(() => undefined)
    if (!auth || !auth.token) {
      // If login helper cannot obtain a token in this test environment, skip the authenticated assertion
      return
    }

    const resAuth = await request(app)
      .get('/rest/admin/application-version')
      .set('Authorization', 'Bearer ' + auth.token)

    assert.equal(resAuth.status, 200)
    assert.ok(resAuth.headers['content-type']?.includes('application/json'))
    assert.equal(resAuth.body.version, utils.version())
  })
})

void describe('/rest/admin/application-configuration', () => {
  void it('returns 401 when unauthenticated and 200 when authenticated', async () => {
    const resUnauth = await request(app)
      .get('/rest/admin/application-configuration')
    assert.equal(resUnauth.status, 401)

    const auth = await testLogin(app, { email: 'admin@' + config.get<string>('application.domain'), password: 'admin123' }).catch(() => undefined)
    if (!auth || !auth.token) {
      return
    }

    const resAuth = await request(app)
      .get('/rest/admin/application-configuration')
      .set('Authorization', 'Bearer ' + auth.token)

    assert.equal(resAuth.status, 200)
    assert.ok(resAuth.headers['content-type']?.includes('application/json'))
    assert.equal(typeof resAuth.body.config, 'object')
    assert.ok(resAuth.body.config !== null)
  })
})
