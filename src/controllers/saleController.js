import { where, Op } from "sequelize";
import Sale from "../models/Sale.js";
import crypto from "node:crypto";

export const createSale = async (req, res) => {
  try {

    const amount = Number.parseFloat(req.body.amount) ?? 0;
    const unit_price = Number.parseFloat(req.body.unit_price) ?? 0;
    const total = Number.parseFloat(amount * unit_price);

    const userToCreate = {
      id: crypto.randomUUID(),
      product_id: crypto.randomUUID(),
      user_id: crypto.randomUUID(),
      total,
      ...req.body
    }

    const sale = await Sale.create(userToCreate);

    return res.status(201).json(sale);
  } catch (error) {
    res.status(500).json(error);
  }
}

export const getSale = async (req, res) => {
  try {
    const q = req.query.q?.trim();
    const date = req.query.date;

    const whereClause = {
      ...(q && {
        [Op.or]: [
          { brand: { [Op.iLike]: `%${q}%` } },
          { category: { [Op.iLike]: `%${q}%` } },
        ],
      }),
      ...(date && {
        created_at: date,
      }),
   };
    
    const sales = await Sale.findAll({
      where: whereClause,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json(sales);
  } catch (error) {
    console.error("[getSale]", error);
    return res.status(500).json({ message: "Erro interno do servidor." });
  }
}

export const getSaleById = async (req, res) => {
  try {
    const id = req.params.id;
    const saleId = await Sale.findByPk(id);

    if (!saleId) {
      res.status(404).send({ message: "Id da venda não encontrado."});
    }

    return res.status(200).json(saleId);
  } catch (error) {
    res.status(500).json(error);
  }
}

export const updateSale = async (req, res) => {
  try {
    const id = req.params.id;
    const saleId = await Sale.findByPk(id);

    if (!saleId) {
      res.status(404).send({ message: "Id da venda não encontrado."});
    }

    const amount = Number.parseFloat(req.body.amount) ?? 0;
    const unit_price = Number.parseFloat(req.body.unit_price) ?? 0;
    const total = Number.parseFloat(amount * unit_price);

    const sale = await Sale.update(
      { 
        brand: req.body.brand,
        amount: amount,
        unit_price: unit_price,
        total: total,
        category: req.body.category,
      },
      {
        where: { 
        id: id 
      },
      }
    )
    return res.status(200).send({ message: "Venda atualizada com sucesso!" });
  } catch (error) {
    res.status(500).json(error);
  }
}

export const deleteSale = async (req, res) => {
  try {
    const id = req.params.id;
    const saleId = await Sale.findByPk(id);

    if (!saleId) {
      res.status(404).send({ message: "Id da venda não encontrado."});
    }

    const sale = await Sale.destroy({
      where: { id: id }
    });
    
    return res.status(200).send({ message: "Venda deletada com sucesso!" });
  } catch (error) {
    res.status(500).json(error);
  }
}