const updateVisitor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone } = req.body;

    const visitor = await Visitor.findByIdAndUpdate(
      id,
      { name, email, phone },
      { new: true }
    );

    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }

    res.json(visitor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};