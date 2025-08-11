import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Wrap, WrapItem, Box, Text, Button } from '@chakra-ui/react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { UserContext } from '../context/userConText';
import image from '../assets/images/6kev0CJXTH-uTozEi5UxrA.webp';
import image4 from '../assets/images/copy.jpg';
import { useToast } from '@chakra-ui/react';

export default function Homepage() {
  const navigate = useNavigate();
  const { user, setLoggedUser } = useContext(UserContext);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState({});
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('hello');
  const toast = useToast();

  useEffect(() => {
    if (message.type === 'success') {
      toast({
        title: 'Comment recognized',
        description: "We've added a comment for you.",
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
    } else if (message.type === 'error') {
      toast({
        title: 'Having some problem creating it.',
        description: 'We are facing some error.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }

    if (message.type) {
      const timeoutId = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 5000);

      return () => clearTimeout(timeoutId);
    }
  }, [message, toast]);

  const handleLogout = () => {
    localStorage.clear();
    setLoggedUser(null);
    navigate('/login');
  };

  const fetchComments = async () => {
    try {
      const response = await fetch('http://localhost:8000/comments');
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      const data = await response.json();
      const groupedComments = data.reduce((acc, comment) => {
        acc[comment.postId] = acc[comment.postId] || [];
        acc[comment.postId].push(comment);
        return acc;
      }, {});
      setComments(groupedComments);
    } 
    catch (error) {
      console.error('Failed to fetch comments:', error);
    }
  };

  const handleInput = (event, postId) => {
    setNewComment((prevDetails) => ({
      ...prevDetails,
      [postId]: { content: event.target.value },
    }));
  };

  const handleCommentSubmit = async (event, postId) => {
    event.preventDefault();
    if (!token) {
      alert('You must be logged in to comment');
      return;
    }
    if (!newComment[postId]?.content) {
      alert('Comment content cannot be empty');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/comments', {
        method: 'POST',
        body: JSON.stringify({ ...newComment[postId], postId }),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        setMessage({ type: 'error', text: toast });
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      setMessage({ type: 'success', text: toast });
      fetchComments();
    } catch (err) {
      console.log(err);
      setMessage({ type: 'error', text: toast });
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Box w="100%" h="60px" bgGradient="linear(to-l, #7928CA, #FF0080)">
        <div className="container mx-auto py-2 flex gap-4">
          <Wrap>
            <WrapItem>
              <Avatar name={user?.name} src={image} />
            </WrapItem>
          </Wrap>
          <Text
            bgClip="text"
            fontSize="3xl"
            fontWeight="extrabold"
            className="w-[40%] bg-white"
          >
            Durga's Blog
          </Text>
          <div className="w-full flex justify-end h-10 py-2">
            <WrapItem>
              <Button colorScheme="black" onClick={handleLogout}>
                Logout
              </Button>
            </WrapItem>
          </div>
        </div>
      </Box>

      <div className="container mx-auto flex py-6">
        <main className="flex-1 px-4">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Featured Post</h2>
            <article className="bg-white p-6 rounded-lg shadow-md">
              <img
                src="https://c4.wallpaperflare.com/wallpaper/830/880/900/nightmare-owl-black-scary-wallpaper-preview.jpg"
                alt="Featured Post"
                className="w-full h-68 object-cover rounded-md mb-4"
              />
              <h3 className="text-xl font-semibold">Owl</h3>
              <p className="mt-2 text-gray-600">
                The owl is a nocturnal bird of prey known for its large eyes, flat face, and silent flight. With excellent night vision and hearing, owls are effective hunters of small mammals, insects, and other birds. Their feathers are adapted for quiet flight, allowing them to sneak up on prey. Owls are often associated with wisdom and can be found in various habitats worldwide.
              </p>
              <div className='flex flex-col'>
                <input
                  type="text"
                  name={`comment-featured-post`}
                  value={newComment['featured-post']?.content || ''}
                  onChange={(event) => handleInput(event, 'featured-post')}
                  placeholder="Add a comment"
                  className="border rounded px-3 py-2 w-[20%] mb-2"
                />
                <Button
                  colorScheme="red"
                  className="w-[10%] "
                  onClick={(event) => handleCommentSubmit(event, 'featured-post')}
                >
                  Add
                </Button>
              </div>
              <div className="mt-4 flex flex-col">
                {comments['featured-post'] && (
                  <>

                    {comments['featured-post'].length > 0 && (
                      <div className="mt-4">
                        <h4 className="font-semibold">Comments:</h4>
                        {comments['featured-post'].map((comment, index) => (
                          <div key={index} className="text-gray-600 mb-2">
                            <p><strong>{comment.name}</strong> {comment.content}</p>
                            <small>{new Date(comment.timestamp).toLocaleString()}</small>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </article>
          </section>

          <h2 className="text-2xl font-semibold mb-4">Recent Posts</h2>
          <article className="bg-white p-6 rounded-lg shadow-md mb-4">
            <img
              src="https://tse2.mm.bing.net/th?id=OIP.Juds6B4pjv7sXh0s8S-zHwHaEK&pid=Api&P=0&h=220"
              alt="Recent Post"
              className="w-full h-70 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">A Tree</h3>
            <p className="mt-2 text-gray-600">
              A tree is a tree, characterized by its distinct features and growth patterns.
            </p>
            <div className="mt-4 flex flex-col">
              <input
                type="text"
                name="name"
                value={newComment.content}
                onChange={handleInput}
                placeholder="Add a comment"
                className="border rounded px-3 py-2 w-[20%] mb-2"
              />
              <Button
                colorScheme="red"
                className="w-[10%] "
                onClick={handleCommentSubmit}
              >
                Add
              </Button>
              {/* <p>{newComment.name}</p> */}
              {comments.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold">Comments:</h4>
                  {comments.map((comment, index) => (
                    <div key={index} className="text-gray-600 mb-2">
                      <p><strong>{comment.name}</strong> {comment.content}</p>
                      <small>{new Date(comment.timestamp).toLocaleString()}</small>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </article>

          <article className="bg-white p-6 rounded-lg shadow-md mb-4">
            <img
              src="https://thumbs.dreamstime.com/b/calm-swampy-river-old-creepy-trees-dark-forest-night-full-moon-scary-halloween-concept-calm-swampy-river-332317533.jpg"
              alt="Recent Post"
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">Determony</h3>
            <p className="mt-2 text-gray-600">
              This scene evokes a sense of mystery, almost like an illusion.
            </p>
            <div className="mt-4 flex flex-col">
              <input
                type="text"
                name="name"
                value={newComment.content}
                onChange={handleInput}
                placeholder="Add a comment"
                className="border rounded px-3 py-2 w-[20%] mb-2"
              />
              <Button
                colorScheme="red"
                className="w-[10%] "
                onClick={handleCommentSubmit}
              >
                Add
              </Button>
              {/* <p>{newComment.name}</p> */}
              <div className="mt-4 flex flex-col">
                <input
                  type="text"
                  name="name"
                  value={newComment.content}
                  onChange={handleInput}
                  placeholder="Add a comment"
                  className="border rounded px-3 py-2 w-[20%] mb-2"
                />
                <Button
                  colorScheme="red"
                  className="w-[10%] "
                  onClick={handleCommentSubmit}
                >
                  Add
                </Button>
                {/* <p>{newComment.name}</p> */}
                {comments.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold">Comments:</h4>
                    {comments.map((comment, index) => (
                      <div key={index} className="text-gray-600 mb-2">
                        <p><strong>{comment.name}</strong> {comment.content}</p>
                        <small>{new Date(comment.timestamp).toLocaleString()}</small>
                      </div>
                    ))}
                  </div>
                )}

              </div>

            </div>
          </article>
        </main>

        <aside className="w-1/4 px-4">
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <img
              src={image4}
              alt="About Me"
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">About Me</h3>
            <p className="mt-2 text-gray-600">
              I have a passion in photography, especially capturing adventurous moments.
            </p>
            <ul className="mt-2 text-gray-600">
              <li><a href="https://www.instagram.com/the_addicted__person_78/" className="hover:underline">Instagram</a></li>
              <li><a href="https://x.com/PsivaDurgaPras6" className="hover:underline">X</a></li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">Archives</h3>
            <ul className="mt-2 text-gray-600">
              <li><a href="#" className="hover:underline">January 2024</a></li>
              <li><a href="#" className="hover:underline">December 2023</a></li>
            </ul>
          </div>
        </aside>

      </div>
    </div>
  );
}