/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { type Request, type Response, type NextFunction } from 'express'
import { ProductModel } from '../models/product'
import { BasketModel } from '../models/basket'
import * as challengeUtils from '../lib/challengeUtils'

import * as utils from '../lib/utils'
import * as security from '../lib/insecurity'
import { challenges } from '../data/datacache'

export function retrieveBasket () {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id

      // Determine authenticated user id in a single verified place. Prefer req.body.UserId
      // (set by security.appendUserId middleware) and fall back to the in-memory map as a last resort.
      const tokenUser = security.authenticatedUsers.from(req)
      const authenticatedUserId = req.body?.UserId ?? tokenUser?.data?.id

      if (!authenticatedUserId) {
        // No authenticated identity available -> deny
        res.sendStatus(401)
        return
      }

      // Scope basket lookup to the authenticated user's id to prevent IDOR/BOLA
      const basket = await BasketModel.findOne({ where: { id, UserId: authenticatedUserId }, include: [{ model: ProductModel, paranoid: false, as: 'Products' }] })

      /* jshint eqeqeq:false */
      challengeUtils.solveIf(challenges.basketAccessChallenge, () => {
        const user = tokenUser
        return user && id && id !== 'undefined' && id !== 'null' && id !== 'NaN' && user.bid && user?.bid != parseInt(id, 10) // eslint-disable-line eqeqeq
      })

      if (!basket) {
        // If no basket is found for this id+user combination, deny access
        res.status(403).json({ status: 'error', data: 'Access denied.' })
        return
      }
      if (((basket?.Products) != null) && basket.Products.length > 0) {
        for (let i = 0; i < basket.Products.length; i++) {
          basket.Products[i].name = req.__(basket.Products[i].name)
        }
      }

      res.json(utils.queryResultToJson(basket))
    } catch (error) {
      next(error)
    }
  }
}
