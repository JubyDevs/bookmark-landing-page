import {useState} from 'react'
import imageUrl from '../imageUrl'

const faqs = [
    {
      question: "What is Bookmark?",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis."
    },
    {
      question: "How can I request a new browser?",
      answer: "Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet."
    },
    {
      question: "Is there a mobile app?",
      answer: "Sed consectetur quam id neque fermentum accumsan. Praesent luctus vestibulum dolor, ut condimentum urna vulputate eget. Cras in ligula quis est pharetra mattis sit amet pharetra purus. Sed sollicitudin ex et ultricies bibendum."
    },
    {
      question: "What about other Chromium browsers?",
      answer: "Integer condimentum ipsum id imperdiet finibus. Vivamus in placerat mi, at euismod dui. Aliquam vitae neque eget nisl gravida pellentesque non ut velit."
    }, 
];

const Faq = () => {

    const [openIndex, setOpenIndex] = useState(null);

    return (
      <div className='mb-10'>
        <hr className='hidden lg:block'/>
        {faqs.map((faq, index) => (
          <div key={index}>
            <button onClick={() => setOpenIndex(openIndex === index ? null : index)} 
            className='w-full flex items-center justify-between text-left text-sm font-medium text-blue950 py-5 sm:text-xl'>

              {faq.question}

              <div className={`transition-transform duration-300 ease hover:cursor-pointer ${openIndex === index ? "rotate-180" : ""}`}>
                <img src={imageUrl('icon-arrow.svg')} alt="" />
              </div>

            </button>

            {openIndex === index && (
              <p className='pb-5 text-blue700'>
                {faq.answer}
              </p>
            )}

            <hr />
          </div>
        ))}

        <hr />
      </div>
    )
}

export default Faq