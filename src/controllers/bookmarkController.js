import Bookmark from '../models/Bookmark.js';
import { generateSummary, extractMetadata } from '../services/jinaService.js';

export const addBookmark = async (req, res) => {
  try {
    const { url, tags = [] } = req.body;
    const metadata = await extractMetadata(url);
    const last = await Bookmark.findOne({ user: req.user._id }).sort({ order: -1 });
    const order = last ? last.order + 1 : 0;

    const bookmark = new Bookmark({
      user: req.user._id,
      url,
      title: metadata.title,
      favicon: metadata.favicon,
      tags: tags.filter(tag => tag.trim()),
      order,
    });
    await bookmark.save();

    generateSummary(url).then(async (summary) => {
      bookmark.summary = summary || '';
      bookmark.summaryStatus = summary ? 'completed' : 'failed';
      await bookmark.save();
    });

    res.status(201).json(bookmark);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const getBookmarks = async (req, res) => {
  const bookmarks = await Bookmark.find({ user: req.user._id }).sort({ order: 1, createdAt: -1 });
  res.json(bookmarks);
};

export const deleteBookmark = async (req, res) => {
  const { id } = req.params;
  await Bookmark.deleteOne({ _id: id, user: req.user._id });
  res.json({ message: 'Deleted' });
};
